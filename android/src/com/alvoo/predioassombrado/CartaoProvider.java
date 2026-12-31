package com.alvoo.predioassombrado;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;

import java.io.File;
import java.io.FileNotFoundException;

/** Entrega, somente para leitura, a imagem do cartao ao app escolhido no compartilhamento. */
public class CartaoProvider extends ContentProvider {
    static final String NOME = "predio-assombrado.png";

    static File arquivo(Context c) {
        return new File(c.getCacheDir(), NOME);
    }

    @Override public boolean onCreate() { return true; }
    @Override public String getType(Uri u) { return "image/png"; }

    @Override
    public ParcelFileDescriptor openFile(Uri u, String modo) throws FileNotFoundException {
        if (!"r".equals(modo) || !NOME.equals(u.getLastPathSegment())) throw new FileNotFoundException();
        return ParcelFileDescriptor.open(arquivo(getContext()), ParcelFileDescriptor.MODE_READ_ONLY);
    }

    @Override
    public Cursor query(Uri u, String[] p, String s, String[] a, String o) {
        if (p == null) p = new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE};
        MatrixCursor c = new MatrixCursor(p);
        Object[] l = new Object[p.length];
        for (int i = 0; i < p.length; i++) {
            if (OpenableColumns.DISPLAY_NAME.equals(p[i])) l[i] = NOME;
            else if (OpenableColumns.SIZE.equals(p[i])) l[i] = arquivo(getContext()).length();
        }
        c.addRow(l);
        return c;
    }

    @Override public Uri insert(Uri u, ContentValues v) { return null; }
    @Override public int delete(Uri u, String s, String[] a) { return 0; }
    @Override public int update(Uri u, ContentValues v, String s, String[] a) { return 0; }
}
