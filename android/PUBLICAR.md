# Publicar o Prédio Assombrado na Google Play

Requisitos conferidos na web em 31/12/2026. Confira de novo no Play Console: mudam com frequência.

## Gerar os arquivos
```
apt install aapt apksigner zipalign dalvik-exchange android-sdk-platform-23 openjdk-21-jdk-headless zip
python3 build.py && VERSION_CODE=1 VERSION_NAME=1.0 android/build.sh
```
Saída em `android/build/` (APK e AAB). Cada envio à Play precisa de `VERSION_CODE` maior que o anterior.

**Chave:** `predio-keys/` (fora do repositório) tem `upload.jks` e `senha.txt`. Faça backup em dois lugares e nunca suba no git. No Play App Signing ela é a chave de envio; se perder, dá para pedir troca ao Google. APKs instalados por fora só atualizam com a mesma chave.

## Antes de enviar
1. Testar o APK num celular (abrir, som, minimizar, botão voltar, compartilhar, cartão, progresso após fechar).
2. O AAB foi montado sem o `bundletool`: validar com `bundletool validate` (baixar de github.com/google/bundletool) ou no upload do teste interno. Se for recusado, gerar pelo Android Studio/bundletool.
3. O SDK usado é o 23 dos repositórios Ubuntu (dl.google.com bloqueado); o `targetSdk` é 36. Se o Play reclamar, compilar com o SDK 36 oficial.

## Passos
1. **Conta** em play.google.com/console: US$ 25 uma vez, cartão (não pré-pago), documento de identidade no seu nome e verificação de um aparelho Android pelo app Play Console.
2. **Criar app:** nome, pt-BR, "Jogo", gratuito. Pacote: `com.alvoo.predioassombrado` (não muda depois).
3. **Política de privacidade:** obrigatória mesmo sem coletar dados. Preencha os campos de `politica-privacidade.html`, publique numa URL pública (ex.: GitHub Pages) e cole no Console. Dentro do app ela já aparece em "Como jogar".
4. **Conteúdo do app:** segurança dos dados (não coleta nem compartilha), anúncios (não), classificação indicativa (IARC; informe o terror leve), público-alvo (incluir menores de 13 anos ativa as regras de Famílias).
5. **Ficha:** descrição curta (até 80) e completa; ícone `loja/icone-512.png`; destaque `loja/destaque-1024x500.png`; 2 a 8 capturas (há exemplos em `loja/captura-*.png`, feitas no navegador; prefira refazer no celular).
   - Curta sugerida: "Ache os gatos no escuro com sua lanterna. Mas o fantasma segue a luz."
6. **Teste interno** (opcional, rápido): enviar o AAB e instalar pela Play.
7. **Teste fechado** (conta pessoal criada após 13/11/2023): pelo menos **12 testadores inscritos por 14 dias seguidos**. Convide uns 15 para ter folga.
8. **Solicitar produção** no painel, respondendo sobre o teste. A análise costuma levar até 7 dias.

## Atenção
- Desde 31/08/2026, apps novos precisam de **targetSdk 36** (já configurado).
- **APK fora da Play no Brasil:** a verificação de desenvolvedor do Android começou em 30/09/2026. A instalação direta pode exigir o fluxo avançado ou o pacote registrado por um desenvolvedor verificado.
- Android 16 ignora o travamento em retrato em telas grandes (tablets): testar.

Fontes: [targetSdk](https://developer.android.com/google/play/requirements/target-sdk) · [conta](https://support.google.com/googleplay/android-developer/answer/6112435) · [teste fechado](https://support.google.com/googleplay/android-developer/answer/14151465) · [privacidade](https://support.google.com/googleplay/android-developer/answer/10144311) · [ficha](https://support.google.com/googleplay/android-developer/answer/9866151) · [verificação](https://developer.android.com/developer-verification)
