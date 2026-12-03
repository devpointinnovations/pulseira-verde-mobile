/** @type {import('cz-git').UserConfig} */
module.exports = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    // Permite nomes próprios e siglas em português no assunto (ex.: Privacidade, CNPJ, E4-06, Sonar).
    "subject-case": [0],
    // Comporta mensagens descritivas usadas no histórico do projeto.
    "header-max-length": [2, "always", 120],
    // Libera linhas mais longas na descrição detalhada (body) ao colar listas ou explicações.
    "body-max-line-length": [0],
  },
  prompt: {
    messages: {
      type: "Selecione o tipo da alteração que você está commitando:",
      scope: "Informe o ESCOPO dessa alteração (opcional, ex.: auth, onboarding, android, dx):",
      customScope: "Informe o escopo personalizado:",
      subject: "Escreva uma descrição CURTA e imperativa da alteração:\n",
      body: 'Forneça uma descrição mais DETALHADA (opcional). Use "|" para quebra de linha:\n',
      breaking: 'Liste quaisquer BREAKING CHANGES (opcional). Use "|" para quebra de linha:\n',
      footerPrefixesSelect: "Selecione o prefixo de issue para o rodapé (opcional):",
      customFooterPrefix: "Informe o prefixo personalizado:",
      footer: "Liste issues fechadas por esta alteração (ex.: #31, #34) (opcional):\n",
      confirmCommit: "Tem certeza que deseja prosseguir com o commit acima?",
    },
    types: [
      { value: "feat", name: "feat:     ✨  Nova funcionalidade", emoji: "✨" },
      { value: "fix", name: "fix:      🐛  Correção de bug", emoji: "🐛" },
      { value: "style", name: "style:    🎨  Formatação, layout visual ou estilos", emoji: "🎨" },
      {
        value: "refactor",
        name: "refactor: ♻️   Refatoração (sem nova feature nem fix)",
        emoji: "♻️",
      },
      { value: "perf", name: "perf:     ⚡️  Melhoria de performance", emoji: "⚡️" },
      { value: "test", name: "test:     ✅  Adição ou ajuste de testes", emoji: "✅" },
      { value: "docs", name: "docs:     📝  Documentação", emoji: "📝" },
      { value: "build", name: "build:    📦️  Build ou dependências", emoji: "📦️" },
      { value: "ci", name: "ci:       🎡  Integração contínua / workflows", emoji: "🎡" },
      { value: "chore", name: "chore:    🔨  Manutenção, configs e tooling (DX)", emoji: "🔨" },
      { value: "revert", name: "revert:   ⏪️  Reverter um commit anterior", emoji: "⏪️" },
    ],
    useEmoji: true,
    emojiAlign: "center",
    confirmColorize: true,
    breaklineNumber: 120,
    breaklineChar: "|",
    allowCustomScopes: true,
    allowEmptyScopes: true,
    skipQuestions: ["breaking", "footerPrefix", "footer"],
    maxHeaderLength: 120,
  },
};
