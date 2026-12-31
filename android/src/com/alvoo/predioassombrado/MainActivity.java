package com.alvoo.predioassombrado;

import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import java.io.FileOutputStream;
import java.io.OutputStream;
import java.lang.reflect.InvocationHandler;
import java.lang.reflect.Method;
import java.lang.reflect.Proxy;

/** Casca WebView do jogo. Compilada contra android-23: APIs novas sao chamadas por reflexao. */
public class MainActivity extends Activity {
    private static final String PAGINA = "file:///android_asset/index.html";
    private WebView web;

    @Override
    protected void onCreate(Bundle estado) {
        super.onCreate(estado);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        FrameLayout raiz = new FrameLayout(this);
        raiz.setBackgroundColor(0xFF06050B);
        web = new WebView(this);
        web.setBackgroundColor(0xFF06050B);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setLongClickable(false);
        web.setHapticFeedbackEnabled(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);          // assets continuam acessiveis
        s.setAllowContentAccess(false);
        s.setBlockNetworkLoads(true);
        s.setSupportZoom(false);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Ponte(), "AndroidPonte");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, String url) {
                return !PAGINA.equals(url);
            }
        });
        raiz.addView(web);
        raiz.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            @Override
            public WindowInsets onApplyWindowInsets(View v, WindowInsets in) {
                aplicarMargens(v, in);
                return in;
            }
        });
        setContentView(raiz);
        registrarVoltar();
        web.loadUrl(PAGINA);
    }

    /** Android 15+ desenha de borda a borda: afasta o jogo do recorte da camera e das barras. */
    private void aplicarMargens(View v, WindowInsets in) {
        int e = in.getSystemWindowInsetLeft(), t = in.getSystemWindowInsetTop();
        int d = in.getSystemWindowInsetRight(), b = in.getSystemWindowInsetBottom();
        if (Build.VERSION.SDK_INT >= 28) {
            try {
                Object c = WindowInsets.class.getMethod("getDisplayCutout").invoke(in);
                if (c != null) {
                    e = Math.max(e, (Integer) c.getClass().getMethod("getSafeInsetLeft").invoke(c));
                    t = Math.max(t, (Integer) c.getClass().getMethod("getSafeInsetTop").invoke(c));
                    d = Math.max(d, (Integer) c.getClass().getMethod("getSafeInsetRight").invoke(c));
                    b = Math.max(b, (Integer) c.getClass().getMethod("getSafeInsetBottom").invoke(c));
                }
            } catch (Exception ignorada) { }
        }
        v.setPadding(e, t, d, b);
    }

    /** Com targetSdk 36 o Android 16 nao chama mais onBackPressed: registra o callback novo. */
    private void registrarVoltar() {
        if (Build.VERSION.SDK_INT < 33) return;
        try {
            Class<?> tipo = Class.forName("android.window.OnBackInvokedCallback");
            Object callback = Proxy.newProxyInstance(tipo.getClassLoader(), new Class<?>[]{tipo},
                new InvocationHandler() {
                    @Override
                    public Object invoke(Object p, Method m, Object[] a) {
                        if ("onBackInvoked".equals(m.getName())) voltar();
                        else if ("hashCode".equals(m.getName())) return System.identityHashCode(p);
                        else if ("equals".equals(m.getName())) return p == a[0];
                        else if ("toString".equals(m.getName())) return "voltar";
                        return null;
                    }
                });
            Object disp = Activity.class.getMethod("getOnBackInvokedDispatcher").invoke(this);
            Class.forName("android.window.OnBackInvokedDispatcher")
                .getMethod("registerOnBackInvokedCallback", int.class, tipo)
                .invoke(disp, 0, callback);
        } catch (Exception ignorada) { }
    }

    @Override
    public void onBackPressed() {
        voltar();
    }

    private void voltar() {
        web.evaluateJavascript("window.__voltar?window.__voltar():'sair'", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String r) {
                if (!"\"ok\"".equals(r)) moveTaskToBack(true);
            }
        });
    }

    @Override
    protected void onPause() {
        web.evaluateJavascript("window.__fundo&&window.__fundo(true)", null);
        web.onPause();
        web.pauseTimers();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.resumeTimers();
        web.onResume();
        web.evaluateJavascript("window.__fundo&&window.__fundo(false)", null);
    }

    @Override
    protected void onDestroy() {
        web.destroy();
        super.onDestroy();
    }

    @Override
    public void onWindowFocusChanged(boolean foco) {
        super.onWindowFocusChanged(foco);
        if (foco) {
            getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
        }
    }

    /** Chamada pelo JS para abrir a folha de compartilhamento do Android. */
    private class Ponte {
        @JavascriptInterface
        public void compartilhar(final String texto, final String pngBase64) {
            try {
                Intent i = new Intent(Intent.ACTION_SEND);
                if (pngBase64 != null && pngBase64.length() > 0) {
                    OutputStream o = new FileOutputStream(CartaoProvider.arquivo(MainActivity.this));
                    try { o.write(Base64.decode(pngBase64, Base64.DEFAULT)); } finally { o.close(); }
                    Uri u = Uri.parse("content://com.alvoo.predioassombrado.cartao/" + CartaoProvider.NOME);
                    i.setType("image/png");
                    i.putExtra(Intent.EXTRA_STREAM, u);
                    i.setClipData(ClipData.newRawUri(CartaoProvider.NOME, u));
                    i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                } else {
                    i.setType("text/plain");
                    i.putExtra(Intent.EXTRA_TEXT, texto);
                }
                startActivity(Intent.createChooser(i, null));
            } catch (Exception ignorada) { }
        }
    }
}
