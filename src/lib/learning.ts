export type LearningQuestion = {
  prompt: string;
  context: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

export type PokjaStage = {
  id: number;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  accent: "cobalt" | "coral" | "lavender" | "mint";
  topics: string[];
  quiz: LearningQuestion[];
  practice: LearningQuestion[];
};

export type StageProgress = {
  quizComplete: boolean;
  practiceComplete: boolean;
};

export const POKJA_STAGES: PokjaStage[] = [
  {
    id: 1,
    number: "01",
    title: "Rancang Jaringannya",
    subtitle: "Perencanaan jaringan",
    description: "Kenali alamat IP, subnet, topologi, dan cara menjaga jaringan tetap aman.",
    duration: "± 10 menit",
    accent: "cobalt",
    topics: ["IP address", "Subnet", "Keamanan"],
    quiz: [
      {
        prompt: "Gateway yang tepat untuk perangkat di VLAN 10 adalah…",
        context: "Di contoh jaringan belajar, VLAN 10 memakai subnet 192.168.10.0/27.",
        options: ["192.168.10.1", "192.168.20.1", "192.168.1.1", "192.168.10.0"],
        answerIndex: 0,
        explanation: "Alamat router 192.168.10.1 menjadi pintu keluar perangkat di VLAN 10.",
      },
      {
        prompt: "Subnet mask untuk jaringan /27 adalah…",
        context: "Subnet mask membantu menentukan bagian jaringan dan bagian perangkat.",
        options: ["255.255.255.0", "255.255.255.224", "255.255.255.240", "255.255.0.0"],
        answerIndex: 1,
        explanation: "/27 setara dengan 255.255.255.224 dan menyediakan 30 alamat perangkat yang bisa dipakai.",
      },
      {
        prompt: "Apa langkah awal yang baik untuk menghadapi ancaman brute force?",
        context: "Brute force adalah percobaan masuk berulang dengan banyak tebakan kata sandi.",
        options: ["Pakai kata sandi kuat dan batasi percobaan masuk", "Bagikan kata sandi admin ke semua orang", "Matikan pencatatan aktivitas", "Gunakan satu kata sandi untuk semua akun"],
        answerIndex: 0,
        explanation: "Kata sandi kuat, pembatasan percobaan, dan pemantauan log membantu mengurangi risiko brute force.",
      },
    ],
    practice: [
      {
        prompt: "Pilih alamat perangkat yang masih berada di VLAN 10.",
        context: "Subnet VLAN 10 adalah 192.168.10.0/27. Gateway-nya 192.168.10.1.",
        options: ["192.168.10.14", "192.168.20.14", "192.168.10.32", "192.168.1.14"],
        answerIndex: 0,
        explanation: "192.168.10.14 termasuk rentang host VLAN 10. Alamat .32 sudah masuk subnet berikutnya.",
      },
      {
        prompt: "Satu komputer staf dan server administrasi harus dipisah. Susunan mana yang paling pas?",
        context: "Jaringan belajar memakai VLAN 10 untuk internal dan VLAN 20 untuk administrasi.",
        options: ["Komputer staf ke VLAN 10, server admin ke VLAN 20", "Semua ke VLAN 1 tanpa pemisahan", "Server admin ke Wi-Fi tamu", "Matikan gateway kedua VLAN"],
        answerIndex: 0,
        explanation: "Memisahkan perangkat ke VLAN sesuai fungsi membantu merapikan alur dan membatasi akses.",
      },
      {
        prompt: "Router utama rusak. Rencana pemulihan pertama yang paling aman adalah…",
        context: "Kamu diminta mengurangi waktu jaringan tidak bisa dipakai.",
        options: ["Periksa gangguan, lalu pulihkan konfigurasi atau ganti perangkat", "Hapus seluruh konfigurasi", "Sebarkan kata sandi admin", "Abaikan sampai pengguna berhenti melapor"],
        answerIndex: 0,
        explanation: "Periksa penyebab gangguan, gunakan cadangan konfigurasi, lalu ganti perangkat bila diperlukan.",
      },
    ],
  },
  {
    id: 2,
    number: "02",
    title: "Pasang Wi-Fi-nya",
    subtitle: "Instalasi jaringan",
    description: "Hubungkan router, access point, dan laptop. Atur Wi-Fi lalu tes koneksinya.",
    duration: "± 12 menit",
    accent: "coral",
    topics: ["Router", "Access point", "Ping"],
    quiz: [
      {
        prompt: "Jika router sudah membagikan alamat DHCP, pengaturan mana yang cocok pada access point?",
        context: "Access point menjadi jembatan Wi-Fi, bukan pembagi alamat kedua.",
        options: ["Matikan DHCP di access point", "Aktifkan dua server DHCP dengan rentang sama", "Hapus alamat LAN router", "Ubah semua laptop ke IP yang sama"],
        answerIndex: 0,
        explanation: "Satu pembagi DHCP menghindari bentrok alamat dan membuat pengaturan lebih mudah diperiksa.",
      },
      {
        prompt: "Pilihan keamanan Wi-Fi yang baik untuk latihan ini adalah…",
        context: "Access point bisa memakai keamanan WPA2-Personal dengan enkripsi AES.",
        options: ["WPA2-Personal + AES dan kata sandi unik", "Jaringan terbuka tanpa kata sandi", "WEP dengan kata sandi pendek", "Nama Wi-Fi disembunyikan saja"],
        answerIndex: 0,
        explanation: "WPA2-Personal dengan AES dan kata sandi kuat lebih aman daripada jaringan terbuka atau WEP.",
      },
      {
        prompt: "Perintah ping berhasil dengan 0% paket hilang. Artinya…",
        context: "Ping mengirim paket kecil untuk mengecek apakah perangkat saling menjawab.",
        options: ["Koneksi antara perangkat yang dites berhasil", "Wi-Fi pasti tidak punya kata sandi", "Semua jaringan internet dunia aman", "Alamat IP perangkat harus dihapus"],
        answerIndex: 0,
        explanation: "Balasan ping tanpa paket hilang menandakan jalur antara dua perangkat tersebut tersambung.",
      },
    ],
    practice: [
      {
        prompt: "Pilih sambungan dasar untuk membangun jaringan Wi-Fi kecil.",
        context: "Laptop akan terhubung tanpa kabel melalui access point.",
        options: ["ISP → Router → Access point → Laptop via Wi-Fi", "Laptop → ISP tanpa router", "Access point → ISP tanpa router", "Laptop → switch tanpa kabel"],
        answerIndex: 0,
        explanation: "Router menghubungkan jaringan, access point menyediakan sambungan nirkabel untuk laptop.",
      },
      {
        prompt: "Access point diberi IP 192.168.10.2/24 dan gateway 192.168.10.1. Apa pengaturan DHCP yang benar?",
        context: "Router 192.168.10.1 sudah menyediakan alamat DHCP untuk klien.",
        options: ["Nonaktifkan DHCP di access point", "Buat server DHCP kedua dengan alamat sama", "Jadikan gateway access point sendiri", "Berikan IP router ke access point"],
        answerIndex: 0,
        explanation: "Access point memakai alamat manajemen sendiri, tetapi pembagian IP tetap dilakukan router.",
      },
      {
        prompt: "Kamu sudah menyambung ke Wi-Fi. Perintah apa yang dipakai untuk menguji router?",
        context: "Alamat gateway router pada latihan adalah 192.168.10.1.",
        options: ["ping 192.168.10.1", "show vlan brief", "format 192.168.10.1", "shutdown 192.168.10.1"],
        answerIndex: 0,
        explanation: "Ping ke alamat gateway memeriksa apakah laptop bisa mencapai router.",
      },
    ],
  },
  {
    id: 3,
    number: "03",
    title: "Atur Jalur Data",
    subtitle: "Konfigurasi & routing",
    description: "Buat VLAN, pilih port switch, dan kenali jalur OSPF maupun BGP.",
    duration: "± 14 menit",
    accent: "lavender",
    topics: ["VLAN", "Trunk", "Routing"],
    quiz: [
      {
        prompt: "Port switch yang membawa beberapa VLAN sekaligus perlu disetel sebagai…",
        context: "Contohnya adalah sambungan trunk antara switch dan router.",
        options: ["Trunk", "Access untuk satu VLAN saja", "Port mati", "DHCP client"],
        answerIndex: 0,
        explanation: "Port trunk membawa lalu lintas dari beberapa VLAN melalui satu sambungan.",
      },
      {
        prompt: "Port yang langsung menghubungkan satu PC ke VLAN 10 biasanya diatur sebagai…",
        context: "Satu port untuk satu perangkat akhir.",
        options: ["Access VLAN 10", "Trunk ke semua VLAN", "Router BGP", "Port tanpa VLAN"],
        answerIndex: 0,
        explanation: "Port access ditetapkan ke satu VLAN, cocok untuk PC pengguna.",
      },
      {
        prompt: "Protokol routing mana yang biasa dipakai untuk bertukar rute antar autonomous system?",
        context: "Pada contoh, dua AS memakai nomor 65001 dan 65002.",
        options: ["BGP", "DHCP", "WPA2", "ARP"],
        answerIndex: 0,
        explanation: "BGP digunakan untuk pertukaran informasi rute antar autonomous system.",
      },
    ],
    practice: [
      {
        prompt: "PC di port Fa0/1 harus masuk VLAN 10. Pilih konfigurasi port yang tepat.",
        context: "PC adalah perangkat akhir, bukan sambungan antarswitch.",
        options: ["switchport mode access, lalu switchport access vlan 10", "switchport mode trunk ke PC", "router bgp 10", "shutdown vlan 10"],
        answerIndex: 0,
        explanation: "Mode access dan penetapan VLAN 10 mengarahkan PC ke jaringan yang benar.",
      },
      {
        prompt: "Switch membawa VLAN 10 dan 20 menuju router. Mode port sambungan itu adalah…",
        context: "Satu kabel harus mengangkut lalu lintas dari dua VLAN.",
        options: ["Trunk", "Access VLAN 10 saja", "Wi-Fi client", "DHCP pool"],
        answerIndex: 0,
        explanation: "Trunk dapat membawa beberapa VLAN; port access hanya ditempatkan pada satu VLAN.",
      },
      {
        prompt: "Dua router dalam satu autonomous system perlu bertukar rute dinamis. Pilih latihan yang sesuai.",
        context: "Materi Pokja 3 mengenalkan OSPF untuk routing dalam satu AS.",
        options: ["Aktifkan OSPF pada kedua router dan umumkan jaringan", "Buat SSID baru", "Matikan seluruh interface", "Ganti semua alamat menjadi sama"],
        answerIndex: 0,
        explanation: "OSPF dapat bertukar rute di dalam satu AS setelah jaringan yang terhubung diumumkan.",
      },
    ],
  },
  {
    id: 4,
    number: "04",
    title: "Jaga Jaringannya",
    subtitle: "Operasional & keamanan",
    description: "Atur hak akses, baca log, dan pilih tindakan saat ada insiden.",
    duration: "± 10 menit",
    accent: "mint",
    topics: ["Hak akses", "Monitoring", "Pemulihan"],
    quiz: [
      {
        prompt: "Prinsip hak akses yang aman untuk akun biasa adalah…",
        context: "Pengguna hanya perlu izin yang dibutuhkan untuk tugasnya.",
        options: ["Berikan izin secukupnya sesuai peran", "Semua pengguna jadi administrator", "Gunakan akun admin bersama", "Matikan semua log"],
        answerIndex: 0,
        explanation: "Hak akses minimum mengurangi risiko perubahan atau penghapusan data tanpa izin.",
      },
      {
        prompt: "Log mencatat banyak percobaan masuk gagal dari akun yang sama. Tindakan awal yang baik adalah…",
        context: "Log membantu melihat waktu, akun, dan aktivitas yang perlu diperiksa.",
        options: ["Periksa aktivitas, amankan akun, dan batasi akses mencurigakan", "Hapus semua log", "Bagikan akun tersebut", "Matikan firewall"],
        answerIndex: 0,
        explanation: "Periksa bukti di log, lindungi akun, lalu batasi akses yang dicurigai.",
      },
      {
        prompt: "SLA latihan menetapkan respons awal insiden critical kurang dari…",
        context: "Tabel SLA pada materi memprioritaskan insiden berdasarkan dampaknya.",
        options: ["1 jam", "4 jam", "8 jam", "24 jam"],
        answerIndex: 0,
        explanation: "Target pada SLA latihan adalah respons awal kurang dari 1 jam untuk insiden critical.",
      },
    ],
    practice: [
      {
        prompt: "Pilih peran yang tepat untuk staf yang hanya perlu membuka aplikasi kerja.",
        context: "Administrator mengelola perangkat; user menjalankan tugas harian.",
        options: ["User dengan izin secukupnya", "Administrator penuh", "Akun bersama tanpa kata sandi", "Auditor sekaligus admin untuk semua orang"],
        answerIndex: 0,
        explanation: "Berikan izin sesuai pekerjaan. Tidak semua pengguna perlu hak administrator.",
      },
      {
        prompt: "Log menunjukkan akses ilegal dari satu akun staf. Langkah mana yang paling tepat?",
        context: "Gunakan catatan aktivitas untuk memahami apa yang terjadi sebelum mengubah sistem.",
        options: ["Tinjau log, batasi akun, lalu dokumentasikan penanganan", "Hapus log dan abaikan", "Beri akun itu akses admin", "Matikan pencatatan aktivitas"],
        answerIndex: 0,
        explanation: "Tinjau bukti, batasi akses yang tidak sah, dan dokumentasikan langkah penanganan.",
      },
      {
        prompt: "Listrik di ruang jaringan padam. Pilih rencana pemulihan yang sesuai.",
        context: "Rencana pemulihan membantu layanan kembali dengan aman.",
        options: ["Gunakan sumber daya cadangan seperti UPS atau genset, lalu cek perangkat", "Cabut kabel semua klien", "Bagikan kata sandi Wi-Fi", "Hapus konfigurasi router"],
        answerIndex: 0,
        explanation: "Sumber daya cadangan menjaga perangkat penting tetap hidup sementara gangguan diperiksa.",
      },
    ],
  },
];

export function createInitialProgress(): StageProgress[] {
  return POKJA_STAGES.map(() => ({ quizComplete: false, practiceComplete: false }));
}

export function canUnlockPokja(progress: StageProgress[], targetIndex: number): boolean {
  if (!Number.isInteger(targetIndex) || targetIndex < 0 || targetIndex >= progress.length) return false;
  return progress.slice(0, targetIndex).every((stage) => stage.quizComplete && stage.practiceComplete);
}

export function isJourneyComplete(progress: StageProgress[]): boolean {
  return progress.length === POKJA_STAGES.length && progress.every((stage) => stage.quizComplete && stage.practiceComplete);
}

export function getFinalScore(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
}

export function getGradeLabel(score: number): string {
  if (score >= 90) return "Mantap banget!";
  if (score >= 80) return "Hebat!";
  if (score >= 70) return "Terus berlatih!";
  return "Coba lagi — kamu bisa!";
}