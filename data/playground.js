export const PLAYGROUND_PHASES = [
  {
    id: "phase-1",
    num: "01",
    label: { id: "Fase 1", en: "Phase 1" },
    title: {
      id: "Rust Programming Fundamentals (Audit Lens)",
      en: "Rust Programming Fundamentals (Audit Lens)",
    },
    status: "active",
    progress: {
      id: "Modul 01-08 Aktif (5 Selesai, 3 Berjalan)",
      en: "Modules 01-08 Active (5 Done, 3 In Progress)",
    },
    learnHref: "/learn#module-01",
    summary: {
      id: "Playground aktif berdasarkan progres saat ini di direktori Belajar Fase 1: 01-Hello-World hingga 08-Flow-of-Control. Setiap challenge memuat materi lengkap terstruktur dan perspektif auditor sebelum kode Rust siap kompilasi.",
      en: "Active playground synced to current Phase 1 repository progress: 01-Hello-World through 08-Flow-of-Control. Each challenge presents complete modular lessons and auditor notes before compilable Rust code.",
    },
    scope: [
      "01-Hello-World (Done)",
      "02-Primitives (Done)",
      "03-Custom-Types (Done)",
      "04-Variable-Bindings (Done)",
      "05-Types (Done)",
      "06-Conversion (In Progress)",
      "07-Expressions (In Progress)",
      "08-Flow-of-Control (In Progress)",
      "09-Functions..24-Meta (Next in Phase 1)",
    ],
  },
  {
    id: "phase-2",
    num: "02",
    label: { id: "Fase 2", en: "Phase 2" },
    title: {
      id: "Solana Smart Contract Development",
      en: "Solana Smart Contract Development",
    },
    status: "coming_soon",
    progress: {
      id: "Coming Soon (Terbuka setelah Fase 1)",
      en: "Coming Soon (Unlocks after Phase 1)",
    },
    learnHref: "/learn#solana-roadmap",
    summary: {
      id: "Lab pengembangan program Native Rust, Anchor, Pinocchio zero-copy, PDA seeds/bumps, Cross-Program Invocation (CPI), serta SPL Token & Token-2022 extensions.",
      en: "Development labs covering Native Rust, Anchor, zero-copy Pinocchio programs, PDA seeds/bumps, Cross-Program Invocation (CPI), and SPL Token / Token-2022 extensions.",
    },
    scope: [
      "Solana Account Model & Rent",
      "Program Derived Addresses (PDA)",
      "Cross-Program Invocation (CPI)",
      "Anchor & Pinocchio Constraints",
      "Token-2022 Extensions",
    ],
  },
  {
    id: "phase-3",
    num: "03",
    label: { id: "Fase 3", en: "Phase 3" },
    title: {
      id: "Solana & DeFi Vulnerabilities Lab",
      en: "Solana & DeFi Vulnerabilities Lab",
    },
    status: "coming_soon",
    progress: {
      id: "Coming Soon",
      en: "Coming Soon",
    },
    learnHref: "/learn#solana-roadmap",
    summary: {
      id: "Tantangan exploit gaya Casino Heist untuk celah klasik dan modern Solana: missing signer/owner check, bump canonicalization, arbitrary CPI, duplicate mutable accounts, dan selisih transfer fee.",
      en: "Casino-Heist-style exploit challenges covering classic and modern Solana flaws: missing signer/owner checks, bump canonicalization, arbitrary CPI, duplicate mutable accounts, and fee-on-transfer accounting.",
    },
    scope: [
      "Missing Owner / Signer Checks",
      "Arbitrary CPI & Re-initialization",
      "PDA Seed & Bump Spoofing",
      "Account Reloading & Closing",
      "AMMs, Vaults & Oracle Rounding",
    ],
  },
  {
    id: "phase-4",
    num: "04",
    label: { id: "Fase 4", en: "Phase 4" },
    title: {
      id: "Modern SVM Testing & Fuzzing",
      en: "Modern SVM Testing & Fuzzing",
    },
    status: "coming_soon",
    progress: {
      id: "Coming Soon",
      en: "Coming Soon",
    },
    learnHref: "/learn#solana-roadmap",
    summary: {
      id: "Skenario penulisan PoC deterministik di LiteSVM dan Mollusk, profiling compute unit, serta stateful fuzzing invariants menggunakan Trident.",
      en: "Deterministic exploit PoC harnesses in LiteSVM and Mollusk, compute-unit profiling, and stateful invariant fuzzing scenarios using Trident.",
    },
    scope: [
      "LiteSVM Deterministic Exploits",
      "Mollusk Instruction Benchmarks",
      "Trident Stateful Fuzzing",
      "Invariant & Property Assertions",
    ],
  },
  {
    id: "phase-5",
    num: "05",
    label: { id: "Fase 5", en: "Phase 5" },
    title: {
      id: "Competitive Auditing & Post-Mortems",
      en: "Competitive Auditing & Post-Mortems",
    },
    status: "coming_soon",
    progress: {
      id: "Coming Soon",
      en: "Coming Soon",
    },
    learnHref: "/learn#solana-roadmap",
    summary: {
      id: "Simulasi audit end-to-end berbasis studi kasus post-mortem Solana dan laporan kontes audit (Sherlock, Code4rena, Cantina) beserta penulisan temuan profesional.",
      en: "End-to-end audit simulations modeled after Solana post-mortems and contest audit reports (Sherlock, Code4rena, Cantina) with structured finding writeups.",
    },
    scope: [
      "Multi-Instruction Audit Scope",
      "Post-Mortem Root-Cause Labs",
      "Proof-of-Concept Triage",
      "Production Remediation Reports",
    ],
  },
];

export const PLAYGROUND_COPY = {
  id: {
    pageTag: "/playground",
    title: "Rust & Smart Contract Security Playground.",
    lead: "Lab CTF 5 fase terinspirasi Casino Heist yang disusun dari progres belajarku. Fase 1 aktif mengikuti modul 01-08 saat ini: pelajari materi lengkap dari catatan modul terlebih dahulu, pahami catatan auditor, lalu mainkan kode Rust lengkapnya secara lokal.",
    backHome: "Kembali ke Portofolio",
    viewRoadmap: "Buka Log & Roadmap /learn",
    phasesHeading: "Roadmap 5 Fase Playground",
    activePhaseBadge: "Aktif",
    comingSoonBadge: "Coming Soon",
    comingSoonNoticeTitle: "Fase Belum Terbuka",
    comingSoonNoticeBody:
      "Tantangan interaktif untuk fase ini disiapkan bertahap setelah fondasi Rust Fase 1 selesai agar tiap lab benar-benar mengikuti hasil belajar nyata.",
    comingSoonScopeLabel: "Cakupan Lab Terjadwal",
    tierAll: "Semua",
    tierBasic: "Basic",
    tierAuditor: "Auditor",
    tierFilterLabel: "Filter tingkat tantangan Fase 1",
    progressLabel: "Progres Fase 1",
    reviewedCountLabel: "Tantangan ditinjau",
    openLab: "Buka Tantangan",
    reviewedBadge: "Ditinjau",
    doneStatus: "Selesai di Repo",
    inProgressStatus: "Sedang Dipelajari",
    backToGrid: "Kembali ke Daftar Fase 1",
    jumpNavLabel: "Navigasi langkah workbench",
    jumpToMaterial: "1. Materi Modul",
    jumpToCode: "2. Kode Playable",
    jumpToFlag: "3. Verifikasi Flag",
    storyStepBadge: "Langkah 1 · Materi Lengkap & Storytelling",
    storyIntroHeading: "Latar Cerita Skenario",
    overviewHeading: "Gambaran Umum Modul",
    coreConceptsHeading: "Materi Inti (Dari Modul Belajar)",
    auditNotesHeading: "Catatan Khusus Security Auditor",
    checklistHeading: "Bekal Sebelum Bermain Kode",
    codeStepBadge: "Langkah 2 · Kode Lengkap Siap Dimainkan",
    codeStepLead:
      "Setelah memahami materi di atas, salin Challenge Code (main.rs) ke editor lokalmu, periksa bagian TODO auditor, dan kompilasi dengan rustc. Tab Defensive Reference menampilkan pola perbaikannya.",
    tabChallenge: "Challenge Code (main.rs)",
    tabDefensive: "Defensive Reference",
    copyCode: "Salin Kode",
    copiedCode: "Tersalin",
    localRunLabel: "Jalankan secara lokal",
    flagStepBadge: "Langkah 3 · Tinjau & Verifikasi Flag",
    reviewedBtnMark: "Tandai Sudah Dipelajari",
    reviewedBtnDone: "Sudah Dipelajari (Klik untuk batal)",
    flagLabel: "Submit Flag",
    flagPlaceholder: "FLAG{<conceptual_placeholder>}",
    flagSubmit: "Verifikasi Flag",
    flagChecking: "Memeriksa...",
    flagEmptyError: "Masukkan flag dengan format FLAG{...} sebelum mengirim.",
    flagFormatError:
      "Format flag harus FLAG{...} dengan 6-64 karakter alfanumerik, underscore, hyphen, atau titik dua.",
    flagUnconfigured:
      "Server verifikasi jarak jauh belum dikonfigurasi pada deployment statis ini. Set NEXT_PUBLIC_PLAYGROUND_API untuk memvalidasi flag terhadap verifier eksternal.",
    flagVerified: "Flag terverifikasi oleh server lab.",
    flagRejected: "Flag belum cocok menurut server verifikasi.",
    flagNetworkError:
      "Gagal menghubungi server verifikasi lab. Pastikan layanan verifier aktif lalu coba lagi.",
    emptyState: "Tidak ada tantangan Fase 1 pada filter ini.",
    phaseSwitchHint:
      "Pilih fase untuk melihat tantangan aktif atau jadwal Fase 2-5",
  },
  en: {
    pageTag: "/playground",
    title: "Rust & Smart Contract Security Playground.",
    lead: "A 5-phase CTF lab inspired by Casino Heist and grounded in my real study progress. Phase 1 follows modules 01-08: study the full module notes and auditor perspective first, then compile and play the full Rust challenge locally.",
    backHome: "Back to Portfolio",
    viewRoadmap: "Open /learn Logs & Roadmap",
    phasesHeading: "5-Phase Playground Roadmap",
    activePhaseBadge: "Active",
    comingSoonBadge: "Coming Soon",
    comingSoonNoticeTitle: "Phase Locked (Coming Soon)",
    comingSoonNoticeBody:
      "Interactive challenges for this phase unlock progressively after Phase 1 Rust fundamentals are completed so every lab stays tied to real study logs.",
    comingSoonScopeLabel: "Planned Lab Scope",
    tierAll: "All",
    tierBasic: "Basic",
    tierAuditor: "Auditor",
    tierFilterLabel: "Filter Phase 1 challenge tier",
    progressLabel: "Phase 1 Progress",
    reviewedCountLabel: "Challenges reviewed",
    openLab: "Open Challenge",
    reviewedBadge: "Reviewed",
    doneStatus: "Done in Repo",
    inProgressStatus: "In Progress",
    backToGrid: "Back to Phase 1 Challenges",
    jumpNavLabel: "Workbench step navigation",
    jumpToMaterial: "1. Full Lesson",
    jumpToCode: "2. Playable Code",
    jumpToFlag: "3. Verify Flag",
    storyStepBadge: "Step 1 · Full Material & Storytelling",
    storyIntroHeading: "Scenario Narrative",
    overviewHeading: "Module Overview",
    coreConceptsHeading: "Core Lesson Notes (From Repository)",
    auditNotesHeading: "Security Auditor Notes",
    checklistHeading: "Pre-Play Checklist",
    codeStepBadge: "Step 2 · Full Playable Rust Code",
    codeStepLead:
      "Once you finish the lesson above, copy Challenge Code (main.rs) locally, solve the auditor TODO checks, and compile with rustc. Switch to Defensive Reference to inspect the hardened pattern.",
    tabChallenge: "Challenge Code (main.rs)",
    tabDefensive: "Defensive Reference",
    copyCode: "Copy Code",
    copiedCode: "Copied",
    localRunLabel: "Compile & run locally",
    flagStepBadge: "Step 3 · Review & Flag Verification",
    reviewedBtnMark: "Mark as Reviewed",
    reviewedBtnDone: "Reviewed (Click to undo)",
    flagLabel: "Submit Flag",
    flagPlaceholder: "FLAG{<conceptual_placeholder>}",
    flagSubmit: "Verify Flag",
    flagChecking: "Checking...",
    flagEmptyError: "Enter a flag in FLAG{...} format before submitting.",
    flagFormatError:
      "Flag must follow FLAG{...} using 6-64 alphanumeric, underscore, hyphen, or colon characters.",
    flagUnconfigured:
      "Remote flag verification is not configured on this static deployment. Set NEXT_PUBLIC_PLAYGROUND_API to validate flags against an external verifier.",
    flagVerified: "Flag verified by the lab server.",
    flagRejected: "Flag rejected by the verification server.",
    flagNetworkError:
      "Unable to reach the lab verification server. Confirm the verifier service is running and retry.",
    emptyState: "No Phase 1 challenges match this filter.",
    phaseSwitchHint:
      "Select a phase to inspect active labs or Phase 2-5 previews",
  },
};

export const PLAYGROUND_CHALLENGES = [
  {
    id: "hello-world-telemetry-format",
    phaseId: "phase-1",
    num: "01",
    tier: "Basic",
    moduleRef: "01-Hello-World",
    moduleStatus: "Done",
    moduleAnchor: "/learn#module-01",
    title: "Format Specifiers & Log Telemetry Leak",
    summary: {
      id: "Audit output println!, format hex/biner, serta pembungkusan Debug agar log diagnostik program tidak membocorkan data internal atau membingungkan operator.",
      en: "Audit println! formatting, hex/binary specifiers, and Debug wrappers so program telemetry avoids leaking internal state or misleading operators.",
    },
    story: {
      id: "Di SolVault CLI versi beta, seorang engineer meninggalkan log diagnostik dari catatan 01-Hello-World untuk memantau antrean transaksi. Saat insiden devnet terjadi, analis sadar positional specifier {0}/{1} tertukar sehingga nama signer dan relayer terbalik di log, sementara format {:?} mencetak nilai nonce internal mentah ke log validator publik.",
      en: "Inside SolVault CLI beta, an engineer left diagnostic logging adapted from 01-Hello-World notes to monitor queue telemetry. During a devnet incident, analysts noticed swapped positional arguments {0}/{1} flipping signer and relayer names in public logs while {:?} dumped raw internal nonce data.",
    },
    learningMaterial: {
      overview: {
        id: "Modul 01 (Hello World) membahas makro formatted print di Rust (println!, format!), cara menyusun placeholder berindeks dan bernama, format basis bilangan (biner, oktal, heksadesimal), alignment padding, serta perbedaan mendasar antara trait Display ({}) dan Debug ({:?}).",
        en: "Module 01 (Hello World) covers Rust formatted printing macros (println!, format!), positional and named placeholders, numeric radix specifiers (binary, octal, hexadecimal), width alignment padding, and the key boundary between Display ({}) and Debug ({:?}).",
      },
      sections: [
        {
          title: {
            id: "1. Positional Arguments ({0}, {1}) & Named Arguments",
            en: "1. Positional ({0}, {1}) & Named Formatting Arguments",
          },
          body: {
            id: "Selain placeholder berurutan {}, println! mendukung indeks posisi seperti {0} dan {1} maupun argumen bernama seperti {subject} {verb} {object}. Kompilator memvalidasi jumlah argumen pada waktu kompilasi, namun tertukarnya posisi {0} vs {1} tetap valid secara sintaks dan bisa menukar makna log.",
            en: "Beyond sequential {} placeholders, println! accepts explicit positional slots such as {0} and {1} plus named fields like {subject} {verb} {object}. The compiler validates argument counts at compile time, yet swapping {0} and {1} compiles cleanly while silently inverting log semantics.",
          },
          code: `println!("{0}, this is {1}. {1}, this is {0}", "Alice", "Bob");
println!("{subject} {verb}", subject="auditor", verb="verifies");`,
        },
        {
          title: {
            id: "2. Format Basis Bilangan (:b, :o, :x) & Width Padding",
            en: "2. Numeric Base Specifiers (:b, :o, :x) & Width Alignment",
          },
          body: {
            id: "Angka yang sama dapat diformat menjadi desimal {}, biner {:b}, oktal {:o}, maupun heksadesimal {:x}. Rust juga menyediakan padding presisi kanan/kiri seperti {number:0>5} (hasil 00001) hingga lebar dinamis {number:0>width$}.",
            en: "A single numeric value can be rendered in decimal {}, binary {:b}, octal {:o}, or hexadecimal {:x}. Rust also supports directional padding like {number:0>5} (yielding 00001) and dynamic widths via {number:0>width$}.",
          },
          code: `println!("Base 2: {:b} | Hex: {:x}", 99999, 99999);
println!("Padded: {number:0>width$}", number=42, width=5); // 00042`,
        },
        {
          title: {
            id: "3. Display ({}) vs Debug ({:?}) pada Struct Kustom",
            en: "3. Display ({}) vs Debug ({:?}) on Custom Structs",
          },
          body: {
            id: "Struct kustom seperti struct Structure(i32); akan ditolak kompilator jika dicetak memakai {}. Anda wajib memilih salah satu: mengimplementasikan trait std::fmt::Display secara eksplisit (mengontrol output publik yang aman), atau menempelkan #[derive(Debug)] dan mencetaknya dengan {:?}.",
            en: "Custom structs such as struct Structure(i32); fail to compile with {}. You must explicitly implement std::fmt::Display to control public formatting, or attach #[derive(Debug)] and print via {:?}.",
          },
          code: `#[allow(dead_code)]
#[derive(Debug)]
struct TelemetryTag(u32); // Tidak bisa memakai {}, harus {:?}`,
        },
      ],
      auditNotes: [
        {
          title: {
            id: "Risiko Makro Log msg! & Derive Debug di Validator Publik",
            en: "Public Validator Log Exposure via msg! and Debug Derives",
          },
          detail: {
            id: "Pada program Solana, makro msg! bekerja memakai mesin format yang sama dengan println!. Menempelkan #[derive(Debug)] pada struct yang menyimpan nonce internal atau field sensitif lalu mencetaknya via {:?} membuat seluruh nilai internal terbaca di block explorer. Implementasikan std::fmt::Debug/Display manual dengan redaksi.",
            en: "In Solana programs, msg! uses the same formatting machinery as println!. Adding #[derive(Debug)] onto structs holding internal nonces or secret seeds and printing them with {:?} exposes internal state in validator logs. Implement masked Display/Debug manually.",
          },
        },
      ],
      checklist: {
        id: [
          "Periksa urutan indeks {0}, {1} agar signer dan delegate tidak tertukar.",
          "Pisahkan representasi Display publik yang ter-redaksi dari internal Debug.",
          "Uji assert di fn main() untuk memastikan data sensitif tidak tercetak ke output log.",
        ],
        en: [
          "Verify {0}, {1} positional slots so signer and delegate identifiers never invert.",
          "Separate public Display formatting with redaction from raw internal Debug output.",
          "Verify assertions inside main() confirm sensitive values never appear in emitted logs.",
        ],
      },
    },
    localCommand: "rustc challenge_01.rs -o challenge_01 && ./challenge_01",
    playableCode: `use std::fmt;

// Challenge 01 (Module 01-Hello-World): SolVault Diagnostic Telemetry
#[derive(Debug)]
struct InternalNonce(u64);

struct SafeReceipt {
    epoch: u64,
    amount_lamports: u64,
    nonce_tag: u8,
}

impl fmt::Display for SafeReceipt {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        // Padded epoch + non-sensitive short tag only
        write!(f, "epoch={:0>5} lamports={} tag=0x{:02x}", self.epoch, self.amount_lamports, self.nonce_tag)
    }
}

fn emit_faulty_log(signer: &str, delegate: &str, secret_nonce: &InternalNonce, lamports: u64) -> String {
    // AUDIT BUG 1: Positional indexes {1} and {0} are swapped, flipping signer and delegate!
    // AUDIT BUG 2: {:?} dumps InternalNonce raw number into public telemetry!
    format!(
        "signer={1} delegate={0} amount_hex={2:x} secret={3:?}",
        signer, delegate, lamports, secret_nonce
    )
}

fn emit_audited_log(signer: &str, delegate: &str, receipt: &SafeReceipt) -> String {
    // TODO (Player): Inspect how Display prevents raw InternalNonce leakage
    // and ensure signer ({0}) and delegate ({1}) never swap positions.
    format!("signer={0} delegate={1} receipt=[{2}]", signer, delegate, receipt)
}

fn main() {
    let raw_nonce = InternalNonce(0xDEADBEEF_u64);
    let receipt = SafeReceipt {
        epoch: 42,
        amount_lamports: 1_000_000,
        nonce_tag: (raw_nonce.0 & 0xFF) as u8,
    };

    let leaked = emit_faulty_log("TreasuryAuthority", "RelayerBot", &raw_nonce, receipt.amount_lamports);
    println!("[VULN LOG]   {}", leaked);

    let safe = emit_audited_log("TreasuryAuthority", "RelayerBot", &receipt);
    println!("[SAFE LOG]   {}", safe);

    assert!(safe.contains("signer=TreasuryAuthority"));
    assert!(safe.contains("epoch=00042"));
    assert!(!safe.contains("DEADBEEF"));
    println!("Audit Check 01 Passed!");
}`,
    defensiveCode: `// Hardened Telemetry Rule:
// Never derive Debug on secret-bearing types unless masked via custom fmt::Debug.
struct MaskedNonce(u64);

impl std::fmt::Debug for MaskedNonce {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        write!(f, "MaskedNonce([REDACTED])")
    }
}

fn format_audit_event(signer: &str, delegate: &str, epoch: u64, amount: u64, nonce: &MaskedNonce) -> String {
    format!(
        "signer={signer} delegate={delegate} epoch={epoch:0>5} lamports={amount} nonce={nonce:?}",
        signer = signer,
        delegate = delegate,
        epoch = epoch,
        amount = amount,
        nonce = nonce,
    )
}`,
  },
  {
    id: "primitives-checked-bounds",
    phaseId: "phase-1",
    num: "02",
    tier: "Basic",
    moduleRef: "02-Primitives",
    moduleStatus: "Done",
    moduleAnchor: "/learn#module-02",
    title: "Primitive Overflow & Safe Slice Bounds",
    summary: {
      id: "Mengaudit aritmetika integer primitif dan pengindeksan slice array[i] vs .get(i) agar tidak terjadi panic atau pembungkusan saldo pada release build.",
      en: "Audit primitive integer arithmetic and slice indexing array[i] vs .get(i) to stop release-build balance wrapping and out-of-bounds node panics.",
    },
    story: {
      id: "KuroBank Devnet menyimpan daftar tarif fee tiap tier dalam array tetap [u64; 4] seperti latihan 02-Primitives/array.rs dan mencatat saldo pool di tipe primitif u64. Ketika user mengirim indeks tier di luar batas array atau menarik lebih dari saldo tersedia, build rilis rentan mengalami node panic maupun silent wraparound.",
      en: "KuroBank Devnet keeps fee schedules inside a fixed [u64; 4] slice modeled after 02-Primitives/array.rs and stores pool reserves in a scalar u64. When callers submit an out-of-range tier index or over-withdraw, release builds risk panics or silent integer wrapping.",
    },
    learningMaterial: {
      overview: {
        id: "Modul 02 (Primitives) merinci dua kelompok tipe bawaan Rust: Scalar Types (integer bertanda ukuran bit eksplisit i8-i128 / u8-u128 / isize / usize, float, bool, char 4 byte, dan unit type ()) serta Compound Types (Tuples heterogen dan Arrays / Slices homogen).",
        en: "Module 02 (Primitives) details Rust's built-in type groups: Scalar Types (bit-sized integers i8-i128 / u8-u128 / isize / usize, floats, bool, 4-byte Unicode char, unit type ()) and Compound Types (heterogeneous Tuples and fixed-length Arrays / Slices).",
      },
      sections: [
        {
          title: {
            id: "1. Skalar Integer, u64/u128 Web3 & Larangan Float",
            en: "1. Integer Bit Widths, Web3 u64/u128 & Float Ban",
          },
          body: {
            id: "Integer default di Rust adalah i32. Di Solana, saldo lamports dan token memakai u64 sedangkan kalkulasi presisi tinggi DeFi memakai u128 (mencegah overflow sementara), dan usize/isize berukuran 8 byte pada arsitektur Solana BPF/SBF 64-bit. Tipe pecahan f32/f64 (IEEE 754) dilarang untuk pencatatan saldo karena risiko ketidakkonsistenan antar validator.",
            en: "Rust defaults integer literals to i32. On Solana, lamports and token balances use u64, intermediate DeFi math uses u128 to avoid overflow, and usize/isize measure 8 bytes on 64-bit Solana BPF/SBF. Floating point f32/f64 (IEEE 754) is avoided for balances to guarantee validator determinism.",
          },
          code: `let lamports: u64 = 1_000_000_000;
let hi_precision: u128 = (lamports as u128) * 10_000;`,
        },
        {
          title: {
            id: "2. Type Inference Lock-In & Aturan Mutability",
            en: "2. Deferred Type Inference & Mutability Constraints",
          },
          body: {
            id: "Kompilator dapat menyimpulkan tipe dari penggunaan di baris berikutnya (misalnya 4294967296i64 mengunci variabel menjadi i64). Namun aturan mutability ketat: mut mengizinkan nilai berubah, TIDAK pernah mengizinkan tipe berubah (mengubah i32 menjadi bool ditolak kecuali memakai shadowing).",
            en: "Rust can infer variable types from subsequent lines (e.g., assigning 4294967296i64 locks the binding as i64). However, mutability only changes the value, NEVER the type: changing i32 into bool fails unless you rebind via shadowing.",
          },
          code: `let mut inferred = 12;
inferred = 4294967296i64; // Mengunci tipe menjadi i64
// inferred = true;       // Compile Error!`,
        },
        {
          title: {
            id: "3. Tuples vs Stack Arrays [T; N] & Safe Slices .get()",
            en: "3. Tuples vs Stack Arrays [T; N] & Safe Slice Indexing",
          },
          body: {
            id: "Tuple menggabungkan tipe berbeda dan dapat dipecah lewat destructuring. Array [u8; 10] menyimpan elemen sejenis berurutan di stack; meminjam sebagian elemen (&array[2..5]) menghasilkan slice fat-pointer (alamat + panjang). Sesuai catatan array.rs: indexing array[100] memicu panic fatal, sedangkan array.get(100) mengembalikan Option None secara aman.",
            en: "Tuples bundle mixed types cleanly, while arrays [u8; 10] store uniform contiguous elements on the stack; borrowing a range (&array[2..5]) creates a fat-pointer slice (pointer + length). Per your array.rs notes, array[100] triggers a fatal panic, whereas array.get(100) safely yields Option::None.",
          },
          code: `let tiers: [u64; 4] = [10, 25, 50, 100];
let safe_lookup: Option<&u64> = tiers.get(99); // None, tidak panic!`,
        },
      ],
      auditNotes: [
        {
          title: {
            id: "Silent Wraparound di Release Mode vs Checked Math",
            en: "Release-Mode Silent Wraparound vs Checked Math",
          },
          detail: {
            id: "Pada debug build, integer overflow/underflow akan panic. Sebaliknya, pada release build (standar kompilasi kontrak Solana BPF/SBF), operator + atau - melakukan silent wrap (0u64 - 1 = u64::MAX). Selalu audit semua mutasi saldo agar memakai checked_add, checked_sub, checked_mul, atau checked_div.",
            en: "In debug builds, arithmetic overflow panics, whereas in release builds (default for Solana BPF/SBF contracts), bare + and - operators wrap silently (turning 0u64 - 1 into u64::MAX). Always enforce checked_add, checked_sub, checked_mul, or checked_div.",
          },
        },
        {
          title: {
            id: "Strict Type Safety (Anti Implicit Coercion) & Slice DoS",
            en: "Strict Type Safety & Out-of-Bounds Slice DoS",
          },
          detail: {
            id: "Rust menolak keras konversi implisit (u8 + u32 atau bool sebagai 1/0 seperti di C/JS), mengeliminasi kelas bug type confusion. Selain itu, indeks user yang langsung dimasukkan ke slice[idx] memberi celah Denial of Service (transaction panic); wajib ganti dengan slice.get(idx).ok_or(...)?.",
            en: "Rust forbids implicit coercions (mixing u8 + u32 or treating booleans as numbers), preventing language-level type confusion. However, user-supplied indices passed directly into slice[idx] cause instruction panics (DoS); replace with slice.get(idx).ok_or(...)?.",
          },
        },
      ],
      checklist: {
        id: [
          "Ganti seluruh array[idx] dari input user menjadi .get(idx).copied().ok_or(...)?.",
          "Ganti penjumlahan fee dan pengurangan saldo dari +/- biasa menjadi checked_add / checked_sub.",
          "Pastikan over-withdrawal ditolak secara eksplisit dengan Err, bukan underflow.",
        ],
        en: [
          "Replace untrusted array[idx] reads with .get(idx).copied().ok_or(...)?.",
          "Use checked_add and checked_sub instead of bare arithmetic on fee/balance fields.",
          "Verify over-withdrawal returns an explicit Err instead of wrapping.",
        ],
      },
    },
    localCommand: "rustc challenge_02.rs -o challenge_02 && ./challenge_02",
    playableCode: `// Challenge 02 (Module 02-Primitives): KuroBank Tier & Balance Bounds
struct FeeSchedule {
    tiers_bps: [u64; 4],
}

impl FeeSchedule {
    fn fee_at_unchecked(&self, tier_idx: usize) -> u64 {
        // VULNERABLE: Direct index panics when tier_idx >= 4
        self.tiers_bps[tier_idx]
    }

    fn fee_at_safe(&self, tier_idx: usize) -> Result<u64, &'static str> {
        // SAFE PATTERN (from array.rs): Use .get(...) -> Option<&u64>
        self.tiers_bps
            .get(tier_idx)
            .copied()
            .ok_or("Err: Tier index out of bounds")
    }
}

fn debit_vault_checked(balance: u64, amount: u64, fee_bps: u64) -> Result<u64, &'static str> {
    // TODO (Player): Replace bare subtraction with checked_add / checked_sub
    let total_debit = amount
        .checked_add(fee_bps)
        .ok_or("Err: Debit sum overflow")?;

    balance
        .checked_sub(total_debit)
        .ok_or("Err: Insufficient vault balance")
}

fn main() {
    let schedule = FeeSchedule {
        tiers_bps: [10, 25, 50, 100],
    };

    // Demonstrate checked slice lookup (tier 99 returns Err instead of panic)
    assert_eq!(schedule.fee_at_safe(99), Err("Err: Tier index out of bounds"));
    let fee = schedule.fee_at_safe(2).expect("valid tier");
    assert_eq!(fee, 50);

    // Check arithmetic boundaries without release wrapping
    assert_eq!(debit_vault_checked(500, 460, fee), Err("Err: Insufficient vault balance"));
    assert_eq!(debit_vault_checked(1_000, 900, fee), Ok(50));

    // Wait: test fee_at_unchecked only with valid index here so binary completes cleanly
    assert_eq!(schedule.fee_at_unchecked(0), 10);
    println!("Audit Check 02 Passed!");
}`,
    defensiveCode: `pub fn settle_tier_debit(
    tiers_bps: &[u64; 4],
    tier_idx: usize,
    balance: u64,
    amount: u64,
) -> Result<u64, &'static str> {
    let fee = tiers_bps
        .get(tier_idx)
        .copied()
        .ok_or("Invalid fee tier")?;
    let total = amount.checked_add(fee).ok_or("Arithmetic overflow")?;
    balance.checked_sub(total).ok_or("Insufficient liquidity")
}`,
  },
  {
    id: "custom-types-state-machine",
    phaseId: "phase-1",
    num: "03",
    tier: "Basic",
    moduleRef: "03-Custom-Types",
    moduleStatus: "Done",
    moduleAnchor: "/learn#module-03",
    title: "Account State Enum & MAX_FEE Constant",
    summary: {
      id: "Menggunakan struct AccountData, enum AccountState, dan const MAX_FEE agar akun berstatus Frozen/Closed tidak bisa dimutasi secara ilegal.",
      en: "Enforce AccountData structs, AccountState enums, and const MAX_FEE invariants so Frozen or Closed custody accounts cannot mutate balances.",
    },
    story: {
      id: "Terinspirasi langsung dari file custom_types_intro.rs milikmu (AccountData, AccountState::Frozen, MAX_FEE = 500), protokol Epoch Custody mengelola akun penyimpanan aset. Tim dev merilis patch pencairan darurat tetapi lalai memeriksa varian enum AccountState sebelum mutasi saldo dan membiarkan parameter fee melampaui konstanta MAX_FEE.",
      en: "Directly inspired by your custom_types_intro.rs file (AccountData, AccountState::Frozen, MAX_FEE = 500), Epoch Custody manages custody vaults. A hotfix emergency withdrawal function skipped validating AccountState before mutating balances and ignored the compile-time MAX_FEE limit.",
    },
    learningMaterial: {
      overview: {
        id: "Modul 03 (Custom Types, salah satu dari 7 Modul Kritis Auditor!) membedah cara memodelkan entitas dunia nyata dan state akun on-chain menggunakan tiga pilar utama: struct (3 bentuk), enum kaya data sebagai state machine, serta pembedaan const dan static.",
        en: "Module 03 (Custom Types, one of the 7 Critical Auditor Modules!) teaches how real-world entities and on-chain account state are modeled using three pillars: structs (3 forms), rich enums as state machines, and compile-time const vs fixed-address static.",
      },
      sections: [
        {
          title: {
            id: "1. Tiga Bentuk Structures (Classic, Tuple/Newtype, Unit)",
            en: "1. Three Forms of Structs (Classic, Tuple/Newtype, Unit)",
          },
          body: {
            id: "Rust mendukung Classic C-style Struct (struct AccountData { owner: String, balance: u64 }), Tuple Struct (struct Lamports(u64); yang menjadi dasar Newtype Pattern untuk mengisolasi jenis data), serta Unit Struct tanpa field (struct AdminRole;) untuk marker type atau trait implementation.",
            en: "Rust offers Classic C-style Structs (struct AccountData { owner: String, balance: u64 }), Tuple Structs (struct Lamports(u64); forming the Newtype safety pattern), and fieldless Unit Structs (struct AdminRole;) used as type markers.",
          },
          code: `struct AccountData { owner: String, balance: u64 }
struct Lamports(u64); // Newtype safety
struct AdminRole;     // Unit marker struct`,
        },
        {
          title: {
            id: "2. Rich Enums & 3 Cara Mencetak Custom Types",
            en: "2. Rich Enumerations & Printing Custom Types",
          },
          body: {
            id: "Berbeda dari enum C/Java, tiap varian enum Rust bisa menyimpan data terpisah: unit-like (Active), tuple-like (Frozen(String)), struct-like (Swap { min_out: u64 }), maupun rekursif via Box<T>. Untuk mencetak custom type secara valid: (1) #[derive(Debug)] + {:?}/{:#?}, (2) akses field individual via titik (.), atau (3) ekstrak muatan varian memakai match.",
            en: "Unlike C/Java enums, Rust enum variants can embed arbitrary payloads: unit-like (Active), tuple-like (Frozen(String)), struct-like (Swap { min_out: u64 }), or recursive Box<T> nodes. Custom types can be inspected via #[derive(Debug)] ({:?}/{:#?}), dot-field printing, or match extraction.",
          },
          code: `#[derive(Debug)]
enum AccountState { Active, Frozen(String), Closed }
// Ekstrak alasan freeze memakai match status { AccountState::Frozen(r) => ... }`,
        },
        {
          title: {
            id: "3. Compile-Time const vs Fixed-Address static",
            en: "3. Compile-Time const vs Fixed-Address static",
          },
          body: {
            id: "const MAX_FEE: u64 = 500 selalu tetap dan langsung di-inline ke bytecode tiap kali dirujuk pada saat kompilasi. Sebaliknya, static menyimpan satu alamat memori permanen sepanjang umur program ('static lifetime), dan melakukan mutasi pada static mut wajib dibungkus unsafe karena rawan race condition.",
            en: "const MAX_FEE: u64 = 500 is immutable and directly inlined into bytecode at compile time. Conversely, static allocates one fixed memory address across program lifetime ('static), and mutating static mut requires unsafe due to data-race hazards.",
          },
          code: `const MAX_FEE: u64 = 500; // Inlined konstan di compile-time`,
        },
      ],
      auditNotes: [
        {
          title: {
            id: "Type Cosplay / Discriminator Confusion & State Machine Bypass",
            en: "Type Cosplay / Discriminator Confusion & State Machine Bypass",
          },
          detail: {
            id: "Di Solana Native, akun adalah raw &[u8]; struct UserAccount dan AdminConfig yang berukuran mirip bisa dipalsukan bila tanpa 8-byte discriminator unik (otomatis via #[account] di Anchor). Selain itu, mengganti enum AccountState dengan boolean ganda rawan desync, atau lupa memblokir status Frozen/Closed sebelum transfer saldo.",
            en: "In native Solana programs, accounts arrive as raw byte slices; structurally similar structs like UserAccount vs AdminConfig allow Type Cosplay attacks without an 8-byte unique discriminator (handled automatically by Anchor #[account]). Never forget matching Frozen/Closed enum variants before mutating balances.",
          },
        },
        {
          title: {
            id: "Memory Alignment Padding & Biaya Rent Exemption",
            en: "Struct Memory Alignment Padding & Rent Waste",
          },
          detail: {
            id: "Urutan field struct yang tidak dirapikan menimbulkan byte padding tersembunyi di memori, membuat ukuran akun membengkak sehingga pengguna membayar biaya Solana rent exemption lebih tinggi.",
            en: "Poorly ordered struct fields introduce compiler alignment padding bytes, inflating serialized account sizes and increasing Solana rent-exemption lamport costs.",
          },
        },
      ],
      checklist: {
        id: [
          "Pastikan audited_withdraw memeriksa AccountState secara ketat dan hanya meloloskan AccountState::Active.",
          "Tolak fee jika melewati konstanta kompilasi const MAX_FEE.",
          "Pastikan varian AccountState::Frozen dan Closed diuji eksplisit di main() agar bebas dead-code warning.",
        ],
        en: [
          "Verify audited_withdraw matches AccountState strictly and permits only AccountState::Active.",
          "Reject any fee exceeding compile-time constant MAX_FEE.",
          "Assert AccountState::Frozen and Closed cases explicitly in main().",
        ],
      },
    },
    localCommand: "rustc challenge_03.rs -o challenge_03 && ./challenge_03",
    playableCode: `// Challenge 03 (Module 03-Custom-Types): Epoch Custody Account Machine
const MAX_FEE: u64 = 500;

#[derive(Debug, PartialEq)]
enum AccountState {
    Active,
    Frozen(String),
    Closed,
}

#[derive(Debug)]
struct AccountData {
    owner: String,
    balance: u64,
    state: AccountState,
}

impl AccountData {
    // AUDIT TARGET: Reject any state except Active, and cap fee at MAX_FEE
    fn audited_withdraw(&mut self, amount: u64, fee: u64) -> Result<u64, String> {
        match &self.state {
            AccountState::Active => {}
            AccountState::Frozen(reason) => {
                return Err(format!("Blocked: account frozen ({})", reason));
            }
            AccountState::Closed => {
                return Err(String::from("Blocked: account closed"));
            }
        }

        if fee > MAX_FEE {
            return Err(String::from("Blocked: fee exceeds MAX_FEE"));
        }

        let total = amount.checked_add(fee).ok_or_else(|| String::from("Overflow"))?;
        self.balance = self
            .balance
            .checked_sub(total)
            .ok_or_else(|| String::from("Insufficient balance"))?;

        Ok(amount)
    }
}

fn main() {
    let mut frozen_vault = AccountData {
        owner: String::from("Kartiko Damar Jati"),
        balance: 1_000_000,
        state: AccountState::Frozen(String::from("audit-hold")),
    };

    assert!(frozen_vault.audited_withdraw(100, 50).is_err());

    let mut closed_vault = AccountData {
        owner: String::from("Kartiko Damar Jati"),
        balance: 0,
        state: AccountState::Closed,
    };
    assert!(closed_vault.audited_withdraw(1, 0).is_err());

    let mut active_vault = AccountData {
        owner: String::from("Kartiko Damar Jati"),
        balance: 1_000_000,
        state: AccountState::Active,
    };

    // Exceeding MAX_FEE must fail
    assert!(active_vault.audited_withdraw(100, MAX_FEE + 1).is_err());
    // Valid withdrawal updates balance accurately
    assert_eq!(active_vault.audited_withdraw(5_000, 100), Ok(5_000));
    assert_eq!(active_vault.balance, 994_900);
    println!("Audit Check 03 Passed! Owner: {}", active_vault.owner);
}`,
    defensiveCode: `// State-first validation prevents mutations on non-active accounts:
fn close_account(account: &mut AccountData) -> Result<u64, &'static str> {
    if !matches!(account.state, AccountState::Active) {
        return Err("Only Active accounts can transition to Closed");
    }
    let remaining = account.balance;
    account.balance = 0;
    account.state = AccountState::Closed;
    Ok(remaining)
}`,
  },
  {
    id: "variable-bindings-shadow-freeze",
    phaseId: "phase-1",
    num: "04",
    tier: "Auditor",
    moduleRef: "04-Variable-Bindings",
    moduleStatus: "Done",
    moduleAnchor: "/learn#module-04",
    title: "Scope Shadowing & Binding Freezing",
    summary: {
      id: "Melacak bug variable shadowing pada inner scope yang membuat pembaruan batas penarikan terbuang sia-sia, serta teknik freezing (let x = x;) untuk menjaga konsistensi check.",
      en: "Catch inner-scope variable shadowing bugs that silently discard limit updates, and apply binding freezing (let x = x;) around critical checks.",
    },
    story: {
      id: "Mengambil inspirasi langsung dari catatan 04-Variable-Bindings (shadowing block_height di dalam blok {}) dan freezing.rs (_mutable_integer = _mutable_integer), BridgeGuard menghitung sisa kuota harian di dalam blok validasi. Akibat tambahan satu keyword let di blok dalam, pengurangan kuota hanya terjadi pada variabel bayangan dan kuota asli di luar blok tetap utuh.",
      en: "Inspired directly by 04-Variable-Bindings (inner-block block_height shadowing) and freezing.rs, BridgeGuard updates daily withdrawal quotas inside a nested block. One unintended let keyword shadows the mutable variable locally, leaving the authoritative outer quota untouched.",
    },
    learningMaterial: {
      overview: {
        id: "Modul 04 (Variable Bindings) menjelaskan filosofi Immutability by Default di Rust serta 4 pilar pengikatan variabel: Mutability (mut), Scope & Shadowing, Declare First (anti-uninitialized memory), dan Freezing untuk membekukan mutabilitas sementara.",
        en: "Module 04 (Variable Bindings) explores Rust's Immutability by Default philosophy across four pillars: explicit Mutability (mut), Scope & Shadowing lifetimes, Declare First initialization safety, and temporary immutability via Freezing.",
      },
      sections: [
        {
          title: {
            id: "1. Immutability by Default vs Kata Kunci mut",
            en: "1. Immutability by Default vs Explicit mut",
          },
          body: {
            id: "Secara default, pengikatan let x = 100; terkunci read-only. Re-assignment hanya diizinkan bila mut ditambahkan secara eksplisit saat deklarasi (Prinsip Least Privilege agar state global tidak berubah tanpa sengaja).",
            en: "By default, let x = 100; is strictly read-only. Re-assignment requires explicit mut at declaration time, enforcing the Least Privilege principle across state variables.",
          },
          code: `let network_time = "Solana Mainnet"; // Immutable
let mut block_height: u32 = 250_000_000;
block_height = 250_000_001;`,
        },
        {
          title: {
            id: "2. Block Scope {} & Type-Changing Shadowing",
            en: "2. Block Scope {} & Variable Shadowing",
          },
          body: {
            id: "Blok kurung kurawal {} menciptakan scope Stack baru. Menulis let block_height = ...; di dalam blok membuat variabel lokal baru yang menutupi variabel luar sementara waktu (dan bahkan boleh berganti tipe data), lalu musnah begitu blok berakhir.",
            en: "Braces {} introduce an isolated Stack scope. Re-declaring let block_height = ...; inside the block creates a separate binding (even allowing type changes) that vanishes once the block closes.",
          },
          code: `{
    let block_height = "Target Block Reached!"; // Shadows outer u32
} // Inner binding dropped; outer u32 remains intact`,
        },
        {
          title: {
            id: "3. Declare First & Anti-Garbage Protection",
            en: "3. Declare First & Uninitialized Memory Guard",
          },
          body: {
            id: "Rust mengizinkan let result; dideklarasikan dahulu sebelum diberi nilai di blok bawah. Berbeda dari C/C++ (int x; berisi data memori sampah yang bisa membocorkan key), kompilator Rust menolak 100% pembacaan variabel yang belum pasti terinisialisasi.",
            en: "Rust lets you declare let result; before initializing it later. Unlike C/C++ where uninitialized variables expose stale stack garbage memory, the Rust compiler forbids reading any uninitialized binding at compile time.",
          },
          code: `let result;
{ result = 10 + 20; }
println!("Terjamin aman dibaca: {}", result);`,
        },
        {
          title: {
            id: "4. Freezing (let x = x; di Scope Lokal)",
            en: "4. Temporary Freezing via Local Shadowing",
          },
          body: {
            id: "Dengan menulis let data = data; (tanpa mut) di dalam blok {}, data mutable dibekukan menjadi immutable sementara selama blok tersebut berjalan. Begitu keluar blok, variabel luar kembali mutable.",
            en: "Writing let data = data; (without mut) inside an inner block freezes a mutable binding as read-only throughout that scope while keeping mutability outside.",
          },
          code: `let mut quota = 1000;
{
    let quota = quota; // Frozen di blok validasi ini!
    // quota = 0;      // Ditolak compiler
}`,
        },
      ],
      auditNotes: [
        {
          title: {
            id: "Shadowing Authorization Bypass (The Masking Bug)",
            en: "Shadowing Authorization Bypass (The Masking Bug)",
          },
          detail: {
            id: "Dalam handler Anchor/Solana, menaruh keyword let tidak sengaja di cabang if (misal let is_authorized = true;) hanya mengubah variabel sementara di dalam cabang, sementara is_authorized di luar tetap bernilai lama! Akibatnya pengecekan otorisasi atau pembaruan kuota bisa gagal diperbarui.",
            en: "Inside Solana/Anchor instruction handlers, writing an accidental let inside an if branch updates only an ephemeral inner binding while the authoritative outer flag or quota stays unchanged.",
          },
          code: `let mut authorized = false;
if condition {
    let authorized = true; // BUG: Variable shadowing menutupi niat mutasi!
}
require!(authorized, ErrCode::Unauthorized); // Selalu gagal / stale!`,
        },
      ],
      checklist: {
        id: [
          "Bandingkan buggy_quota_update (shadowing dengan let) vs audited_quota_update (mutasi outer + freezing).",
          "Jangan pernah memberi mut pada binding yang tidak perlu diubah.",
          "Gunakan pola let snapshot = snapshot; sebelum blok assertion kritikal.",
        ],
        en: [
          "Compare buggy_quota_update (inner let shadow) against audited_quota_update.",
          "Avoid adding mut unless state mutation is strictly intentional.",
          "Apply let snapshot = snapshot; to freeze critical values inside verification blocks.",
        ],
      },
    },
    localCommand: "rustc challenge_04.rs -o challenge_04 && ./challenge_04",
    playableCode: `// Challenge 04 (Module 04-Variable-Bindings): BridgeGuard Quota Shadowing
fn buggy_quota_update(initial_quota: u64, withdraw: u64) -> u64 {
    #[allow(unused_mut)]
    let mut remaining_quota = initial_quota;

    {
        // VULNERABLE SHADOWING: 'let' creates a separate local variable!
        let remaining_quota = remaining_quota.saturating_sub(withdraw);
        let _logged_inside = remaining_quota;
    }

    // Outer remaining_quota stayed equal to initial_quota!
    remaining_quota
}

fn audited_quota_update(initial_quota: u64, withdraw: u64) -> Result<u64, &'static str> {
    let mut remaining_quota = initial_quota;

    // Update the outer mutable binding without 'let'
    remaining_quota = remaining_quota
        .checked_sub(withdraw)
        .ok_or("Err: Daily quota exceeded")?;

    // FREEZING PATTERN (from freezing.rs): Freeze binding before emitting audit check
    {
        let remaining_quota = remaining_quota;
        // remaining_quota = 0; // Compiler guarantees frozen binding cannot be tampered here!
        if remaining_quota > initial_quota {
            return Err("Invariant violated");
        }
    }

    Ok(remaining_quota)
}

fn main() {
    let leaked_quota = buggy_quota_update(1_000, 400);
    assert_eq!(leaked_quota, 1_000, "Buggy shadowing left outer quota untouched");

    let real_quota = audited_quota_update(1_000, 400).expect("valid quota update");
    assert_eq!(real_quota, 600);
    assert!(audited_quota_update(600, 700).is_err());

    println!("Audit Check 04 Passed! Quota decremented safely to {}", real_quota);
}`,
    defensiveCode: `// Isolate read-only verification scopes with freezing instead of shadowing outer state:
fn verify_and_commit(limit: &mut u64, debit: u64) -> Result<(), &'static str> {
    let next_limit = limit.checked_sub(debit).ok_or("Quota exceeded")?;
    {
        let next_limit = next_limit; // frozen immutable snapshot for audit assertions
        if next_limit > *limit {
            return Err("Invalid decrease");
        }
    }
    *limit = next_limit;
    Ok(())
}`,
  },
  {
    id: "types-as-truncation-aliasing",
    phaseId: "phase-1",
    num: "05",
    tier: "Auditor",
    moduleRef: "05-Types",
    moduleStatus: "Done",
    moduleAnchor: "/learn#module-05",
    title: "Silent as Truncation & Unit Aliasing",
    summary: {
      id: "Menyingkirkan casting as yang memotong bit secara diam-diam (seperti 1000_u32 as u8 -> 232) dan membedakan alias tipe dari unit proteksi sebenarnya.",
      en: "Eliminate silent bitwise truncation via as casts (such as 1000_u32 as u8 -> 232) and separate syntactic type aliases from true domain unit safety.",
    },
    story: {
      id: "Mengacu pada eksperimenmu di 05-Types/types_intro.rs (big_number: u32 = 1000 dicasting ke u8 menghasilkan 232, dan type MicroLamports = u64), modul FeeRouter menaruh fee protokol ke integer 8-bit dengan operator as, serta menerima nilai lamports mentah tanpa membedakannya dari microlamports.",
      en: "Matching your experiments in 05-Types/types_intro.rs (1000_u32 cast with as u8 yielding 232 modulo 2^8, plus type MicroLamports = u64), FeeRouter narrows fee tiers via as and mixes raw u64 aliases across compute-budget functions.",
    },
    learningMaterial: {
      overview: {
        id: "Modul 05 (Types, salah satu dari 7 Modul Kritis Auditor!) membedah prinsip Statically & Strongly Typed di Rust tanpa konversi implisit melalui 4 sub-topik: Explicit Casting (as), Numeric Literals & size_of_val, Type Inference pada koleksi seperti Vec::new(), dan Type Aliasing (type).",
        en: "Module 05 (Types, one of the 7 Critical Auditor Modules!) covers Rust's Statically & Strongly Typed design with zero implicit coercion across four pillars: Explicit Casting (as), Numeric Literals & size_of_val, Collection Inference (Vec::new), and Type Aliasing (type).",
      },
      sections: [
        {
          title: {
            id: "1. Explicit Casting (as) & Silent Bitwise Truncation",
            en: "1. Explicit Casting (as) & Silent Bitwise Truncation",
          },
          body: {
            id: "Operator as tidak pernah gagal saat runtime. Saat angka besar dipaksa masuk ke tipe integer lebih sempit, bit atas dipotong diam-diam (modulo 2^N): 1000_u32 as u8 menjadi 232 (karena 1000 mod 256 = 232). Pada float ke integer, nilai melebihi kapasitas akan tersaturasi (300.0_f32 as u8 -> 255) dan NaN menjadi 0.",
            en: "The as operator never fails at runtime. Casting a wider integer into a narrower one silently discards high bits modulo 2^N: 1000_u32 as u8 yields 232 (1000 mod 256). Float-to-int casts saturate out-of-range values (300.0_f32 as u8 -> 255) and turn NaN into 0.",
          },
          code: `let big_number: u32 = 1000;
let truncated = big_number as u8; // 232 (silent bit truncation!)`,
        },
        {
          title: {
            id: "2. Literals, Suffix & Ukuran Fisik Memori (size_of_val)",
            en: "2. Literals, Type Suffixes & std::mem::size_of_val",
          },
          body: {
            id: "Literal tanpa anotasi default ke i32 dan f64, atau dikunci langsung lewat suffix seperti 1u8, 2u32, 3.14f32. Fungsi std::mem::size_of_val(&x) mengukur ukuran fisik variabel dalam byte di memori.",
            en: "Unannotated numeric literals default to i32 or f64, or carry explicit suffixes like 1u8, 2u32, 3.14f32. std::mem::size_of_val(&x) inspects exact byte footprint in memory.",
          },
          code: `let fee_rate = 250u64;
println!("Size: {} bytes", std::mem::size_of_val(&fee_rate)); // 8 bytes`,
        },
        {
          title: {
            id: "3. Type Inference Koleksi Dinamis (Vec::new)",
            en: "3. Deferred Type Inference on Collections",
          },
          body: {
            id: "Saat menulis let mut vec = Vec::new();, kompilator menangguhkan penentuan tipe elemen sampai operasi pertama (vec.push(5u32)) yang mengunci tipe koleksi secara permanen menjadi Vec<u32>.",
            en: "Declaring let mut vec = Vec::new(); defers element type resolution until the first concrete usage (e.g., vec.push(5u32)), which permanently locks the type as Vec<u32>.",
          },
          code: `let elem = 5u32;
let mut numbers = Vec::new();
numbers.push(elem); // Compiler mengunci numbers: Vec<u32>`,
        },
        {
          title: {
            id: "4. Type Alias (type MicroLamports = u64) BUKAN Newtype Safety",
            en: "4. Type Aliases (type Alias = u64) vs Newtype Safety",
          },
          body: {
            id: "Keyword type hanyalah sinonim sintaksis (wajib CamelCase). Kompilator menganggap type Lamports = u64 dan type Tokens = u64 identik dengan u64 sehingga tidak menghalangi pencampuran keduanya. Untuk keamanan unit ekonomi hakiki, bungkus dengan tuple struct Newtype.",
            en: "Type aliases create syntactic synonyms only (CamelCase convention). The compiler treats type Lamports = u64 and type Tokens = u64 identically, permitting accidental mixing. Use tuple-struct Newtypes for compile-time denomination safety.",
          },
          code: `type WeakAlias = u64;          // Sama saja dengan u64 mentah
struct MicroLamports(u64);     // Newtype: anti tertukar Lamports!`,
        },
      ],
      auditNotes: [
        {
          title: {
            id: "Celah Integer Truncation Bernilai Jutaan Dolar (as u32 / as u8)",
            en: "High-Severity Integer Truncation via Narrowing `as` Casts",
          },
          detail: {
            id: "Memperkecil u64 ke u32 dengan operator as (misal 4_294_967_297u64 as u32 -> 1) memotong bit atas sehingga setor dana raksasa atau fee protokol bisa menyusut menjadi nyaris nol. Aturan auditor: haramkan narrowing cast memakai as dan wajibkan u8::try_from / TryInto (Modul 06).",
            en: "Casting u64 to u32 with as (e.g., 4_294_967_297u64 as u32 -> 1) silently truncates upper bits so huge fees or deposits collapse near zero. Ban narrowing as casts and require TryFrom/TryInto instead.",
          },
        },
      ],
      checklist: {
        id: [
          "Amati mengapa legacy_tier_byte_bug mengembalikan 232 ketika menerima 1_000.",
          "Gunakan Newtype struct MicroLamports(u64) bersama u8::try_from(...) untuk menolak overflow.",
          "Pastikan konversi di luar batas > 255 gagal aman lewat Result Err.",
        ],
        en: [
          "Observe why legacy_tier_byte_bug outputs 232 for input 1_000.",
          "Combine Newtype struct MicroLamports(u64) with u8::try_from(...) to block silent truncation.",
          "Confirm values > 255 return a clean Err.",
        ],
      },
    },
    localCommand: "rustc challenge_05.rs -o challenge_05 && ./challenge_05",
    playableCode: `use std::convert::TryFrom;

// Challenge 05 (Module 05-Types): MicroLamport Truncation & Alias Isolation
type LegacyMicroLamports = u64; // Weak alias: accepts any raw u64!

// Strong Newtype Pattern prevents mixing Lamports and MicroLamports
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
struct MicroLamports(u64);

fn legacy_tier_byte_bug(bps: LegacyMicroLamports) -> u8 {
    // VULNERABLE (from types_intro.rs): 1000 mod 256 = 232!
    bps as u8
}

fn safe_tier_byte(bps: MicroLamports) -> Result<u8, &'static str> {
    // TODO (Player): Enforce fallible range narrowing instead of 'as u8'
    u8::try_from(bps.0).map_err(|_| "Err: Fee byte overflow (> 255)")
}

fn main() {
    // Demonstrate the silent modulo wrap observed in 05-Types notes
    let raw_fee: LegacyMicroLamports = 1_000;
    assert_eq!(legacy_tier_byte_bug(raw_fee), 232);

    // Safe boundary prevents silent wraparound
    assert_eq!(
        safe_tier_byte(MicroLamports(1_000)),
        Err("Err: Fee byte overflow (> 255)")
    );
    assert_eq!(safe_tier_byte(MicroLamports(200)), Ok(200));

    println!("Audit Check 05 Passed! Safe conversion blocked silent truncation.");
}`,
    defensiveCode: `// Separate economic denominations with distinct Newtypes + checked narrowing:
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Lamports(pub u64);

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct MicroLamports(pub u64);

pub fn micro_to_tier_u8(val: MicroLamports) -> Result<u8, &'static str> {
    u8::try_from(val.0).map_err(|_| "Value exceeds u8 capacity")
}`,
  },
  {
    id: "conversion-tryfrom-decoder",
    phaseId: "phase-1",
    num: "06",
    tier: "Auditor",
    moduleRef: "06-Conversion",
    moduleStatus: "In Progress",
    moduleAnchor: "/learn#module-06",
    title: "Fallible TryFrom Instruction Decoder",
    summary: {
      id: "Mewajibkan trait TryFrom/TryInto untuk memvalidasi input eksternal ke domain type (seperti EvenNumber & lot validator) alih-alih From yang selalu sukses.",
      en: "Enforce TryFrom/TryInto when decoding untrusted inputs into constrained domain types rather than infallible From defaults.",
    },
    story: {
      id: "Terinspirasi latihanmu di 06-Conversion/try_from_try_into.rs (struct EvenNumber dan TryFrom<i32>), Program Dispatch menerima ukuran lot order dan tag instruksi dari calldata klien. Handler lama memakai konversi diam-diam sehingga nilai negatif, ganjil, atau melewati u32 bisa menyelinap masuk tanpa penolakan.",
      en: "Rooted in your 06-Conversion/try_from_try_into.rs practice (struct EvenNumber implementing TryFrom<i32>), Program Dispatch decodes client order sizes from untrusted inputs. Older helpers coerced invalid numbers silently instead of enforcing strict fallible validation.",
    },
    learningMaterial: {
      overview: {
        id: "Modul 06 (Conversion, salah satu dari 7 Modul Kritis Auditor!) menyediakan solusi idiomatik pengganti casting as lewat std::convert: (1) Infallible From & Into, (2) Fallible TryFrom & TryInto dengan Result, serta (3) Konversi Strings via Display/ToString dan FromStr (.parse::<T>()).",
        en: "Module 06 (Conversion, one of the 7 Critical Auditor Modules!) replaces risky as casts with standard traits under std::convert: (1) Infallible From & Into, (2) Fallible TryFrom & TryInto returning Result, and (3) String conversions via Display/ToString and FromStr (.parse::<T>()).",
      },
      sections: [
        {
          title: {
            id: "1. Infallible Conversion: Trait From & Timbal Balik Into",
            en: "1. Infallible Conversions via From & Reciprocal Into",
          },
          body: {
            id: "From dan Into hanya boleh dipakai jika konversi dijamin 100% pasti berhasil untuk seluruh nilai input (contoh: Dollar ke Cent, atau u32 ke u64). Cukup implementasikan From<Source> for Target, maka Rust otomatis menyediakan Into gratis lewat blanket implementation.",
            en: "From and Into apply strictly when every possible input converts without error (such as widening u32 to u64 or Dollar to Cent). Implementing From<Source> for Target automatically unlocks Into via Rust's blanket trait impl.",
          },
          code: `struct Cent(u32);
struct Dollar(u32);
impl From<Dollar> for Cent {
    fn from(d: Dollar) -> Self { Cent(d.0 * 100) }
}`,
        },
        {
          title: {
            id: "2. Fallible Conversion: Trait TryFrom & TryInto",
            en: "2. Fallible Conversions via TryFrom & TryInto",
          },
          body: {
            id: "Ketika ada syarat validasi (misal angka harus genap, non-nol, atau narrowing u64 -> u32), wajib gunakan TryFrom dan TryInto. Keduanya mewajibkan pendefinisian type Error dan mengembalikan Result<Self, Self::Error> sehingga kegagalan ditolak bersih.",
            en: "Whenever domain constraints apply (even parity, positive bounds, or narrowing u64 to u32), implement TryFrom / TryInto with an explicit type Error returning Result<Self, Self::Error>.",
          },
          code: `use std::convert::TryFrom;
let narrowed = u32::try_from(1_000u64); // Ok(1000)
let too_big = u32::try_from(u64::MAX); // Err(...), aman!`,
        },
        {
          title: {
            id: "3. ToString / Display & Parsing String (.parse::<T>())",
            en: "3. Formatting Strings & Parsing with .parse::<T>() Turbofish",
          },
          body: {
            id: "Mengubah struct ke String dilakukan lewat trait fmt::Display (yang otomatis memberi .to_string()). Sebaliknya, membaca string menjadi angka dilakukan melalui trait FromStr lewat .parse() dan sintaks Turbofish ::<> seperti \"100\".parse::<u32>().",
            en: "Implementing fmt::Display grants .to_string() automatically. Converting text back into strongly typed primitives uses FromStr via .parse() and Turbofish ::<> syntax such as \"100\".parse::<u32>().",
          },
          code: `let amount: Result<u64, _> = "2500".parse::<u64>();`,
        },
      ],
      auditNotes: [
        {
          title: {
            id: "Jangan Memakai From + panic! (DoS) & Bahaya .parse().unwrap()",
            en: "Never Panic Inside From (DoS) & Avoid .parse().unwrap()",
          },
          detail: {
            id: "Ekosistem Rust mengasumsikan From tidak pernah gagal. Menaruh validasi input user di dalam From lalu memanggil panic! (atau memakai .parse::<u64>().unwrap() pada memo/parameter transaksi) membuka celah Denial of Service. Pada batas kepercayaan (calldata/RPC), wajib gunakan TryFrom atau match/.map_err(?).",
            en: "Rust conventions guarantee From is infallible. Placing validation with panic! inside From (or calling .parse::<u64>().unwrap() on external strings) lets attackers trigger transaction DoS. Enforce TryFrom and graceful Result error propagation at all trust boundaries.",
          },
        },
      ],
      checklist: {
        id: [
          "Telusuri bagaimana TryFrom<i64> for EvenBatchLot memvalidasi positif (> 0), batas u32::try_from, dan bilangan genap.",
          "Pastikan seluruh test negatif (-4, 5, i64::MAX) ditolak dengan Err deskriptif.",
          "Bandingkan dengan Defensive Reference untuk deserialisasi instruction tag + amount.",
        ],
        en: [
          "Inspect how TryFrom<i64> for EvenBatchLot checks positivity, u32::try_from range, and even parity.",
          "Verify invalid cases (-4, 5, i64::MAX) reject cleanly with descriptive Err variants.",
          "Compare against Defensive Reference for instruction tag deserialization.",
        ],
      },
    },
    localCommand: "rustc challenge_06.rs -o challenge_06 && ./challenge_06",
    playableCode: `use std::convert::TryFrom;

// Challenge 06 (Module 06-Conversion): TryFrom Domain Order Validator
#[derive(Debug, PartialEq)]
struct EvenBatchLot(u32);

impl TryFrom<i64> for EvenBatchLot {
    type Error = &'static str;

    fn try_from(val: i64) -> Result<Self, Self::Error> {
        if val <= 0 {
            return Err("Err: Batch lot must be strictly positive");
        }
        let narrowed = u32::try_from(val).map_err(|_| "Err: Batch lot exceeds u32 max")?;
        if narrowed % 2 != 0 {
            return Err("Err: Batch lot must be an even number");
        }
        Ok(EvenBatchLot(narrowed))
    }
}

fn dispatch_order(raw_lot: i64) -> Result<u32, &'static str> {
    // Player verifies TryFrom rejects <= 0, odd values, and > u32::MAX
    let lot = EvenBatchLot::try_from(raw_lot)?;
    Ok(lot.0)
}

fn main() {
    assert_eq!(dispatch_order(-4), Err("Err: Batch lot must be strictly positive"));
    assert_eq!(dispatch_order(5), Err("Err: Batch lot must be an even number"));
    assert_eq!(dispatch_order(i64::MAX), Err("Err: Batch lot exceeds u32 max"));
    assert_eq!(dispatch_order(1_000), Ok(1_000));

    println!("Audit Check 06 Passed! TryFrom rejected all invalid domain inputs.");
}`,
    defensiveCode: `use std::convert::TryFrom;

#[derive(Debug, PartialEq)]
pub enum VaultInstruction {
    Deposit(u64),
    Withdraw(u64),
}

impl TryFrom<(u8, u64)> for VaultInstruction {
    type Error = &'static str;

    fn try_from((tag, amount): (u8, u64)) -> Result<Self, Self::Error> {
        if amount == 0 {
            return Err("Amount must be non-zero");
        }
        match tag {
            0 => Ok(Self::Deposit(amount)),
            1 => Ok(Self::Withdraw(amount)),
            _ => Err("Unknown instruction tag"),
        }
    }
}`,
  },
  {
    id: "expressions-semicolon-unit-trap",
    phaseId: "phase-1",
    num: "07",
    tier: "Basic",
    moduleRef: "07-Expressions",
    moduleStatus: "In Progress",
    moduleAnchor: "/learn#module-07",
    title: "Block Expressions & Semicolon Unit Drop",
    summary: {
      id: "Membedakan statement berakhiran titik koma (;) yang bernilai unit () dengan tail expression di dalam block expressions agar evaluasi risiko vault tidak hilang.",
      en: "Distinguish semicolon-terminated statements evaluating to unit () from tail expressions inside blocks so risk scores and guard checks are preserved.",
    },
    story: {
      id: "Mengacu pada latihanmu di 07-Expressions/block_expressions.rs (let _luas_lingkaran = { ...; pi * r * 2 };), auditor TreasuryGate meninjau blok kalkulasi batas kolateral. Di helper lain, penambahan satu tanda titik koma di akhir blok menindas nilai balik ekspresi menjadi tipe unit () tanpa pesan error apa pun.",
      en: "Echoing your 07-Expressions/block_expressions.rs practice (evaluating block tail expressions cleanly), TreasuryGate auditors inspect a compound collateral-cap block. Nearby helper code appended a stray semicolon inside a block, silently collapsing its return value into unit ().",
    },
    learningMaterial: {
      overview: {
        id: "Modul 07 (Expressions) membahas sifat Expression-Oriented pada Rust. Hampir semua struktur di Rust, termasuk blok {} dan if/else, mengevaluasi nilai akhir yang dapat langsung di-assign kecuali bila ditekan oleh tanda titik koma (;) menjadi unit type ().",
        en: "Module 07 (Expressions) teaches Rust's expression-oriented design: almost every construct including {} blocks and if/else evaluates to a value unless suppressed by a trailing semicolon (;) into the unit type ().",
      },
      sections: [
        {
          title: {
            id: "1. Statements vs Expressions & Menghilangkan Ternary",
            en: "1. Statements vs Expressions & Direct Assignment",
          },
          body: {
            id: "Deklarasi let x = 5u32; adalah statement (tidak menghasilkan nilai balik). Ekspresi x + 1 menghasilkan nilai 6. Karena if/else di Rust juga bertindak sebagai ekspresi, penetapan variabel seperti discount_rate bisa langsung diisi tanpa mut maupun ternary operator.",
            en: "Binding declarations (let x = 5u32;) are statements producing no value, while x + 1 is an expression evaluating to 6. Because if/else is also an expression, bindings can receive computed values directly without mut or ternary syntax.",
          },
          code: `let limit: u64 = if is_whitelisted { 100_000 } else { 1_000 };`,
        },
        {
          title: {
            id: "2. Block Expressions {} & Tail Expression (Tanpa Semicolon)",
            en: "2. Block Expressions {} & Semicolon Suppression",
          },
          body: {
            id: "Variabel yang dibuat di dalam {} terisolasi di frame lokal (seperti pi pada block_expressions.rs), dan baris terakhir TANPA titik koma otomatis menjadi nilai kembalian blok. Sebaliknya, menambahkan titik koma (;) pada baris terakhir menindas nilai asli dan memaksa blok mengembalikan unit type ().",
            en: "Local bindings created inside {} stay scoped to that block, while omitting a trailing semicolon on the final line returns its evaluated value. Appending a semicolon suppresses the value and returns unit ().",
          },
          code: `let cap = { let base = 100; base * 2 };   // Bernilai 200
let dropped = { let base = 100; base * 2; }; // Bernilai ()`,
        },
        {
          title: {
            id: "3. Semantik Unit Type () & Efisiensi Stack 0 Byte (ZST)",
            en: "3. Unit Type () Semantics & 0-Byte ZST Stack Efficiency",
          },
          body: {
            id: "Tipe unit () adalah Zero-Sized Type (ZST) dengan ukuran memori tepat 0 byte (std::mem::size_of::<()>() == 0). Di blockchain Solana yang membatasi memori stack 4 KB per frame dan Compute Units ketat, Result<(), ProgramError> memberi laporan sukses tanpa membebani stack.",
            en: "The unit type () is a Zero-Sized Type (ZST) consuming exactly 0 bytes (std::mem::size_of::<()>() == 0). Given Solana's strict 4 KB stack frame limit, Result<(), ProgramError> communicates success with zero memory overhead.",
          },
          code: `assert_eq!(std::mem::size_of::<()>(), 0); // Nol byte di stack/heap`,
        },
      ],
      auditNotes: [
        {
          title: {
            id: "Accidental Unit Return, CEI Order & Explicit Early Return",
            en: "Unit Return Traps, Left-to-Right Order & CEI Pattern",
          },
          detail: {
            id: "Tiga prinsip auditor Modul 07: (1) Waspadai trailing semicolon pada helper/Result expression yang membuang hasil cek, (2) Gunakan tail expression (tanpa ;) untuk hasil normal Ok(()) di akhir fungsi dan cadangkan keyword return eksplisit untuk guard clause penolakan awal, (3) Karena evaluasi argumen berjalan ketat kiri-ke-kanan, selalu pisahkan State Check sebelum State Mutation (Checks-Effects-Interactions).",
            en: "Three key Modul 07 audit rules: (1) Watch for trailing semicolons dropping fallible results, (2) reserve tail expressions for normal completion and explicit return for early error guards, and (3) separate state checks before state mutations (Checks-Effects-Interactions) rather than mutating inside function-call arguments.",
          },
        },
      ],
      checklist: {
        id: [
          "Lihat bagaimana broken_statement_demo menghasilkan () karena trailing semicolon.",
          "Verifikasi compute_collateral_cap mengembalikan Option<u64> secara langsung lewat tail expression tanpa semicolon.",
          "Biasakan #[must_use] pada fungsi kalkulasi penting agar nilai baliknya tidak terbuang oleh ';'.",
        ],
        en: [
          "Inspect why broken_statement_demo returns () due to its trailing semicolon.",
          "Confirm compute_collateral_cap returns Option<u64> via an un-terminated tail expression.",
          "Use #[must_use] on critical evaluation helpers so callers cannot silently discard values.",
        ],
      },
    },
    localCommand: "rustc challenge_07.rs -o challenge_07 && ./challenge_07",
    playableCode: `// Challenge 07 (Module 07-Expressions): TreasuryGate Block Expression Guard
fn compute_collateral_cap(deposit: u64, multiplier: u64, reserve_floor: u64) -> Option<u64> {
    // Note how block evaluation behaves just like 07-Expressions/block_expressions.rs:
    let allowed_cap: Option<u64> = {
        let boosted = deposit.checked_mul(multiplier)?;
        // No trailing semicolon here so Option<u64> is returned from the block!
        boosted.checked_sub(reserve_floor)
    };

    allowed_cap
}

fn broken_statement_demo(balance: u64, withdraw: u64) -> () {
    // Example of a semicolon turning an evaluation into unit ():
    let _discarded = {
        let _x = balance.checked_sub(withdraw);
    };
    _discarded
}

fn main() {
    // Demonstrate statement evaluation returning unit ()
    assert_eq!(broken_statement_demo(100, 20), ());

    // Verify block tail expression propagates None when floor > boosted deposit
    assert_eq!(compute_collateral_cap(100, 2, 250), None);
    assert_eq!(compute_collateral_cap(100, 3, 50), Some(250));

    println!("Audit Check 07 Passed! Block expressions evaluated without unit trap.");
}`,
    defensiveCode: `// Always mark Result/Option-returning helpers with #[must_use] when appropriate
// and terminate fallible expressions with '?' rather than dropping them with ';'.
#[must_use]
fn calculate_net_stake(gross: u64, fee_bps: u64) -> Option<u64> {
    let fee = gross.checked_mul(fee_bps)?.checked_div(10_000)?;
    gross.checked_sub(fee) // tail expression, no trailing semicolon
}`,
  },
  {
    id: "flow-control-loop-labels-guards",
    phaseId: "phase-1",
    num: "08",
    tier: "Auditor",
    moduleRef: "08-Flow-of-Control",
    moduleStatus: "In Progress",
    moduleAnchor: "/learn#module-08",
    title: "Labeled Loops & Strict Control Paths",
    summary: {
      id: "Mengaudit alur loop berlabel ('luar / 'dalam), nilai break, dan percabangan otorisasi agar batch settlement tidak berhenti prematur atau meloloskan state salah.",
      en: "Audit labeled loops ('outer / 'inner), break-value propagation, and strict branch guards so settlement batches neither stall nor bypass checks.",
    },
    story: {
      id: "Langsung berakar pada 08-Flow-of-Control/loops.rs ('luar/'dalam, break counter;, dan numbers.iter_mut()), BatchSettler memproses antrean kliring multi-batch. Menarget label break yang salah atau memakai fallback wildcard pada match membuat entri berbahaya terlewati tanpa pembatalan transaksi.",
      en: "Drawn straight from your 08-Flow-of-Control/loops.rs notes ('luar/'dalam nested labels, break-with-value, and iter_mut()), BatchSettler processes nested clearing queues. Mis-targeting loop labels or relying on permissive wildcards lets invalid entries pass without reverting.",
    },
    learningMaterial: {
      overview: {
        id: "Modul 08 (Flow of Control, salah satu dari 7 Modul Kritis Auditor!) membahas pengendalian alur eksekusi bertipe aman: if/else ekspresi, loop berlabel dan pengembalian nilai break, for iterator, exhaustive match & match guards, hingga pola modern if let / let-else.",
        en: "Module 08 (Flow of Control, one of the 7 Critical Auditor Modules!) covers type-safe execution paths: expression-based if/else, value-returning and labeled loops, safe for-in iterators, exhaustive match & guards, plus concise if let / let-else.",
      },
      sections: [
        {
          title: {
            id: "1. Ekspresi if/else Seragam & loop Returning Value",
            en: "1. Uniform if/else Expressions & Value-Returning loops",
          },
          body: {
            id: "Seluruh cabang if dan else harus mengembalikan tipe data identik. Perulangan tak terbatas loop dapat mengembalikan nilai langsung melalui break counter; seperti pencarian nonce sederhana.",
            en: "All branches of an if/else expression must evaluate to the exact same type. An unconditional loop can yield a result directly via break counter; upon termination.",
          },
          code: `let result = loop {
    counter += 1;
    if counter == 10 { break counter * 2; } // Menghasilkan 20
};`,
        },
        {
          title: {
            id: "2. Labeled Loops ('luar / 'dalam) & Iterator Aman",
            en: "2. Nested Loop Labels ('luar / 'dalam) & Safe Iterators",
          },
          body: {
            id: "Loop bersarang dapat diberi label ('luar:, 'dalam:) sehingga break 'luar; langsung menghentikan loop paling luar tanpa perlu flag boolean tambahan. Untuk mengiterasi koleksi, pakai range inklusif 1..=5 atau .iter_mut() agar bebas kesalahan off-by-one.",
            en: "Nested loops support explicit labels ('outer:, 'inner:) so break 'outer; or continue 'inner; jumps precisely across nesting levels. Range syntax 1..=5 and .iter_mut() eliminate manual index off-by-one bugs.",
          },
          code: `'luar: loop {
    'dalam: loop {
        break 'luar; // Keluar seketika dari loop terluar
    }
}`,
        },
        {
          title: {
            id: "3. Exhaustive match & Guards vs if let / let-else",
            en: "3. Exhaustive match & Guards vs let-else Early Exits",
          },
          body: {
            id: "Kompilator Rust memaksa match mencakup semua kemungkinan pola, mendukung range (13..=19) dan kondisi guard (Active(bal) if bal > 1000). Di Rust 1.65+, pola modern let-else menyingkat ekstraksi validasi sambil memaksa cabang else melakukan diverge (return, break).",
            en: "The Rust compiler enforces exhaustive coverage across match arms while supporting ranges (13..=19) and guard predicates (Active(bal) if bal > 1000). Modern let-else clauses unwrap values cleanly while forcing the else branch to diverge.",
          },
          code: `let Some(key) = optional_signer else {
    return Err("Missing signer"); // Wajib diverge (return / break)
};`,
        },
      ],
      auditNotes: [
        {
          title: {
            id: "1. Bahaya Lazy Wildcard (_ =>) pada Enum Status Akun",
            en: "1. Dangers of Lazy Wildcards (_ =>) on Account State Enums",
          },
          detail: {
            id: "Memakai wildcard _ => execute_transfer() pada AccountStatus membuka celah besar apabila di masa depan ditambahkan varian baru seperti Uninitialized atau Closed. Selalu tulis seluruh varian secara eksplisit tanpa wildcard agar compiler memberi peringatan saat enum bertambah.",
            en: "Using a catch-all _ => execute_transfer() arm silently authorizes any newly added enum variants in future upgrades (such as Uninitialized or Closed). Enumerate every variant explicitly so the compiler catches unhandled states.",
          },
        },
        {
          title: {
            id: "2. DoS via Unbounded Loops (Solana 200.000 CU) & Forgotten Revert",
            en: "2. Unbounded Loop CU Exhaustion DoS & let-else Safety",
          },
          detail: {
            id: "Loop yang panjangnya bergantung penuh pada array dinamis user rentan kehabisan Compute Budget (200.000 CU di Solana), mengunci kontrak secara permanen (DoS). Gunakan pagination batas tetap, dan terapkan let-else untuk mencegah kelalaian return Err pada validasi bersarang.",
            en: "Iterating over user-controlled dynamic arrays risks exhausting Solana's 200,000 Compute Unit budget (permanent DoS). Always cap or paginate batch loops and use let-else so missing checks always diverge cleanly.",
          },
        },
      ],
      checklist: {
        id: [
          "Telusuri bagaimana continue 'inner melewati dust zero sementara cap violation memicu return Err bersih.",
          "Pastikan settle_batches menjumlahkan dengan checked_add agar batch besar tidak overflow.",
          "Bandingkan dengan apply_yield_round pada Defensive Reference yang memakai return Err langsung tanpa break parsial.",
        ],
        en: [
          "Trace how continue 'inner skips zero dust while cap violations return Err immediately.",
          "Confirm settle_batches uses checked_add to prevent batch sum overflow.",
          "Inspect apply_yield_round in Defensive Reference avoiding partial commit breaks.",
        ],
      },
    },
    localCommand: "rustc challenge_08.rs -o challenge_08 && ./challenge_08",
    playableCode: `// Challenge 08 (Module 08-Flow-of-Control): BatchSettler Loop Labels & Guards
#[derive(Debug, PartialEq)]
enum EntryResult {
    Settled(u64),
    Flagged,
}

fn settle_batches(batches: &[&[u64]], max_per_entry: u64) -> Result<u64, &'static str> {
    let mut total_settled: u64 = 0;

    'outer: for batch in batches.iter() {
        'inner: for &amount in batch.iter() {
            if amount == 0 {
                // Skip zero-dust entry inside current batch only; continue outer queue
                continue 'inner;
            }
            if amount > max_per_entry {
                // Critical cap violation halts entire settlement via 'outer check
                return Err("Err: Entry exceeds batch safety cap");
            }
            total_settled = total_settled
                .checked_add(amount)
                .ok_or("Err: Settlement sum overflow")?;
        }
        // Explicitly mark clean completion of each outer batch
        let _batch_done = EntryResult::Settled(total_settled);
        if _batch_done == EntryResult::Flagged {
            break 'outer;
        }
    }

    Ok(total_settled)
}

fn main() {
    let valid_queues: [&[u64]; 2] = [&[100, 0, 200], &[50, 150]];
    assert_eq!(settle_batches(&valid_queues, 500), Ok(500));

    let capped_queues: [&[u64]; 2] = [&[100, 600], &[50]];
    assert_eq!(
        settle_batches(&capped_queues, 500),
        Err("Err: Entry exceeds batch safety cap")
    );

    println!("Audit Check 08 Passed! Labeled queue guards checked all entries.");
}`,
    defensiveCode: `// Prefer explicit Result propagation inside batch loops over early 'break' exits:
fn apply_yield_round(rewards: &mut [u64], cap: u64) -> Result<(), &'static str> {
    for reward in rewards.iter_mut() {
        if *reward > cap {
            return Err("Reward cap exceeded");
        }
        *reward = reward.checked_mul(10).ok_or("Reward overflow")?;
    }
    Ok(())
}`,
  },
];
