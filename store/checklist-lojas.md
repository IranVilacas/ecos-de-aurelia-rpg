# Checklist Play Store + App Store (sem publicar/pagar ainda)
## Pronto
- [x] Pacote/bundle: br.com.ecosdeaurelia.rpg, versão 2.0.0 (3), campanha completa 3 capítulos
- [x] EAS production: Android AAB, iOS build de loja, submit em rascunho interno
- [x] Ícone, feature graphic e 5 screenshots Android + 5 iPhone (conceito; recapturar telas reais dos 3 capítulos antes do envio final)
- [x] Listing, privacidade, termos, classificação e data safety rascunhados
- [x] Sem permissões Android, sem tracking, sem coleta de dados
## Precisa do Iran / contas
- [ ] Google Play Console ativo (taxa única de desenvolvedor; confirmar valor no cadastro)
- [ ] Apple Developer ativo (assinatura anual; confirmar valor) + login/2FA para certificados
- [ ] E-mail de suporte e URLs públicas HTTPS de privacidade/termos
- [ ] Confirmar nome/marca Ecos de Aurélia e pacote definitivo antes do 1º envio
- [ ] Gerar AAB (`npm run build:store:android`) e build iOS (`npm run build:store:ios`) no Expo
- [ ] Teste interno Play + TestFlight, corrigir rejeições, só então produção
