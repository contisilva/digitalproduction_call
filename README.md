# 🎬 Sistema de Formulários NABA Proddig 2025

Sistema completo de candidatura online para o Bando NABA Proddig 2025 - DEVAUD (Desenvolvimento de Conteúdos Audiovisuais).

## 📋 Descrição

Sistema web funcional que permite aos usuários completarem online todos os formulários necessários para submissão de projetos audiovisuais ao programa NABA Proddig 2025.

## ✨ Funcionalidades

### Sistema de Formulários
- **8 Seções Completas**: Todos os módulos do bando implementados
- **Navegação Progressiva**: Sistema de stepper com indicador visual de progresso
- **Validação em Tempo Real**: Validação de campos obrigatórios e formatos
- **Salvamento Automático**: Dados salvos automaticamente no navegador
- **Campos Inteligentes**: Cálculos automáticos e campos condicionais

### Seções Implementadas

1. **Seção 1: Registro Inicial**
   - Geração automática de código de projeto
   - Seleção de categoria (Cortometraggio, Videogiochi, Serie)
   - Informações básicas do projeto e empresa
   - Cálculo automático de financiamento (60%)

2. **Seção 2: Informações Administrativas**
   - Dados completos do coordenador
   - Dados da empresa (PIVA, REA, capital social)
   - Tabela dinâmica de composição societária
   - Budget resumido com cálculo de percentuais
   - Declarações de elegibilidade

3. **Seção 3: Descrição Técnica**
   - Sinopse completa com contador de caracteres
   - Objetivos artísticos e narrativos
   - Target audience
   - Inovação e tecnologias
   - Approach visual e sonoro
   - Plano de desenvolvimento
   - Team criativo
   - Sustentabilidade e inclusão

4. **Seção 4: Dados Adicionais**
   - Campos específicos por categoria (condicionais)
   - Seleção de plataformas target
   - Tecnologias utilizadas
   - Requisitos técnicos
   - Localização e acessibilidade

5. **Seção 5: Budget Detalhado**
   - Tabela completa com categorias A-F
   - Cálculo automático de subtotais
   - Validação de totais
   - Financiamento e cofinanciamento

6. **Seção 6: Dossier Criativo**
   - Checklist interativa completa
   - Upload de PDF do dossier
   - Validação de especificações técnicas

7. **Seção 7: Documentação de Direitos**
   - 4 tipos de contratos (opção, unilateral, coprodução, adattamento)
   - Campos condicionais baseados no tipo escolhido
   - Upload de contratos assinados

8. **Seção 8: Documentação Empresa**
   - Dados da empresa emergente
   - Upload de certificado de abertura
   - Validação de data (< 12 meses)

### Recursos Técnicos

- ✅ **Contadores de caracteres** para todos os campos com limite
- ✅ **Validação de formatos**: PIVA, Codice Fiscale, email, telefone
- ✅ **Cálculos automáticos**: Budget, percentuais, financiamento
- ✅ **Tabelas dinâmicas**: Adicionar/remover linhas
- ✅ **Upload de arquivos**: PDF com validação de tamanho
- ✅ **Salvamento local**: LocalStorage do navegador
- ✅ **Design responsivo**: Funciona em desktop, tablet e mobile
- ✅ **Feedback visual**: Alertas, mensagens de erro/sucesso

## 🚀 Como Usar

### Instalação Local

1. **Clone ou baixe os arquivos**
2. **Abra o arquivo `index.html`** em um navegador moderno
3. Não requer servidor - funciona direto no navegador!

### Uso no GitHub Pages

1. **Faça upload dos arquivos para o GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - NABA Proddig 2025"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/naba-proddig-2025.git
   git push -u origin main
   ```

2. **Ative o GitHub Pages**:
   - Vá em Settings > Pages
   - Source: Deploy from a branch
   - Branch: main / (root)
   - Save

3. **Acesse o site**:
   - URL: `https://SEU-USUARIO.github.io/naba-proddig-2025/`

## 📁 Estrutura de Arquivos

```
naba-proddig-2025/
├── index.html          # Página principal com HTML e CSS
├── app.js             # Lógica JavaScript completa
└── README.md          # Este arquivo
```

## 💾 Persistência de Dados

- **Salvamento Automático**: A cada 30 segundos e ao mudar de seção
- **Salvamento Manual**: Botão "Salva Bozza" em cada seção
- **Armazenamento Local**: Dados salvos no localStorage do navegador
- **Recuperação**: Botão "Caricare Bozza Salvata" na página inicial

⚠️ **Atenção**: Os dados são salvos apenas no navegador local. Para não perder dados:
- Não limpe o cache/cookies do navegador
- Use sempre o mesmo navegador e dispositivo
- Exporte os dados regularmente

## 🎨 Design

- **Cores Institucionais**: Azul e tons acadêmicos
- **Interface Profissional**: Design limpo e moderno
- **Totalmente Responsivo**: Adapta-se a qualquer tela
- **Acessível**: Labels ARIA e navegação por teclado

## 🔧 Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilização moderna com variáveis CSS
- **JavaScript (Vanilla)**: Lógica sem dependências
- **LocalStorage API**: Persistência de dados
- **Responsive Design**: Media queries

## ⚙️ Funcionalidades Avançadas

### Validações Implementadas
- Formato PIVA italiano (11 dígitos)
- Formato Codice Fiscale
- Email válido
- Telefone
- Datas lógicas
- Percentuais totalizando 100%
- Limites de caracteres

### Cálculos Automáticos
- Financiamento 60% do total
- Cofinanciamento 40%
- Percentuais de budget
- Subtotais de tabelas

### Campos Condicionais
- Campos específicos aparecem baseados na categoria escolhida
- Tipos de contrato mostram campos diferentes
- Validações adaptadas ao contexto

## 📱 Compatibilidade

### Navegadores Suportados
- ✅ Chrome/Edge (versão 90+)
- ✅ Firefox (versão 88+)
- ✅ Safari (versão 14+)
- ✅ Opera (versão 76+)

### Dispositivos
- ✅ Desktop (1920x1080 e superiores)
- ✅ Laptop (1366x768)
- ✅ Tablet (768x1024)
- ✅ Mobile (375x667 e superiores)

## 🐛 Solução de Problemas

### Os dados não estão sendo salvos
- Verifique se o navegador permite localStorage
- Não use modo privado/anônimo
- Verifique permissões de cookies

### Campos não estão aparecendo
- Verifique se selecionou a categoria na Seção 1
- Recarregue a página
- Limpe o cache do navegador

### Arquivo não carrega
- Verifique o tamanho (max 50MB)
- Use apenas PDFs
- Tente outro arquivo

## 🔐 Segurança e Privacidade

- ✅ Todos os dados ficam **apenas no navegador do usuário**
- ✅ Nenhum dado é enviado para servidores externos
- ✅ Sem cookies de rastreamento
- ✅ Sem análises ou tracking
- ✅ Código aberto e auditável

## 📝 Próximos Passos (Opcional)

Para uma versão mais completa, considere adicionar:

1. **Backend**: 
   - API para salvar dados no servidor
   - Banco de dados para persistência
   - Sistema de autenticação

2. **Geração de PDF**:
   - Biblioteca jsPDF para exportar formulário completo
   - Template profissional formatado

3. **Envio de Formulário**:
   - Integração com email
   - Upload para servidor
   - Confirmação de submissão

4. **Tabelas Dinâmicas Completas**:
   - Adicionar/remover linhas funcionais
   - Validação de subtotais

5. **Validações Avançadas**:
   - Verificação de PIVA online
   - Validação de datas contra calendário real
   - Cross-validation entre seções

## 👨‍💻 Autor

Desenvolvido por **André Conti Silva**
- Research Fellow, University of Bologna
- Professor, NABA Milano
- Especialista em Digital Media, Design e Educação

## 📄 Licença

Este projeto é open source e está disponível para uso livre.

## 🤝 Contribuições

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Suporte

Para dúvidas ou problemas:
- Abra uma issue no GitHub
- Entre em contato através do repositório

---

**Versão**: 1.0  
**Data**: Janeiro 2025  
**Status**: ✅ Pronto para produção

🎬 **Boa sorte com suas candidaturas!**