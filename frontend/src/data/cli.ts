// /cli sahifasi faktlari. Manba: sunnatbeeCLI (origin/main) README, config va LICENSE.
// Eski SUNNATBEE nomi GitHub'da bo'sh — faqat joriy egasining manzillari ishlatiladi.
export const CLI_URL = 'https://aidevix.uz/cli';
export const CLI_REPO = 'https://github.com/SunnatbekYusupovTech/sunnatbeeCLI';
export const CLI_RELEASES = `${CLI_REPO}/releases/latest`;
export const CLI_UPDATED = '2026-12-23';
const BOOTSTRAP = 'https://raw.githubusercontent.com/SunnatbekYusupovTech/sunnatbeeCLI/main/bootstrap.sh';

export const INSTALL_BLOCKS: { title: string; note?: string; code: string }[] = [
  {
    title: 'Linux va macOS (bash yoki zsh)',
    note: "O'rnatgach yangi terminal oching. git hamda curl yoki wget kerak.",
    code: `curl -fsSL ${BOOTSTRAP} | bash`,
  },
  { title: "curl bo'lmasa: wget bilan", code: `wget -qO- ${BOOTSTRAP} | bash` },
  {
    title: 'Windows: Git Bash',
    note: "Avval Git for Windows'ni o'rnating va buyruqni Git Bash oynasida yozing, cmd yoki PowerShell'da emas.",
    code: `curl -fsSL ${BOOTSTRAP} | bash`,
  },
  {
    title: 'Windows: CRYPT_E_NO_REVOCATION_CHECK xatosi chiqsa',
    code: `curl --ssl-no-revoke -fsSL ${BOOTSTRAP} | bash`,
  },
  { title: 'npm', note: "Node.js va ishga tushishi uchun bash kerak. macOS'da yuqoridagi curl buyrug'ini tanlang.", code: 'npm install -g aidevix' },
  { title: 'Scoop (Windows)', code: `scoop bucket add aidevix ${CLI_REPO}\nscoop install aidevix` },
  {
    title: "Qo'lda: git clone",
    code: `git clone ${CLI_REPO}.git ~/.ai-cli\nbash ~/.ai-cli/install.sh`,
  },
];

export const CHECK_COMMANDS = 'aidevix --doctor\naidevix';
export const UNINSTALL_COMMANDS = 'bash ~/.ai-cli/uninstall.sh\n# sozlamalarni ham o\'chirish:\nrm -rf ~/.config/ai-cli ~/.ai-cli';

export const CLI_COMMANDS: [command: string, what: string][] = [
  ['aidevix', 'Interaktiv menyuni ochadi.'],
  ['aidevix claude', "Agentni nomi bo'yicha to'g'ridan-to'g'ri ishga tushiradi."],
  ['aidevix --list', "Barcha CLI'lar va ular o'rnatilgan yoki yo'qligini ko'rsatadi."],
  ['aidevix --free', 'Faqat bepul deb belgilangan agentlar menyusini ochadi.'],
  ['aidevix --doctor', "Muhitni tekshiradi: vositalar, PATH, agentlar holati."],
  ['aidevix --update', "O'rnatilgan barcha agentlarni yangilaydi."],
];
