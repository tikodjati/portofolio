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
      id: "Playground aktif berdasarkan progres saat ini di direktori Belajar Fase 1: 01-Hello-World hingga 08-Flow-of-Control. Setiap challenge diawali materi berbasis storytelling sebelum kode Rust lengkap siap kompilasi.",
      en: "Active playground synced to current Phase 1 repository progress: 01-Hello-World through 08-Flow-of-Control. Each challenge opens with storytelling learning material before revealing full compilable Rust code.",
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
    lead: "Lab CTF 5 fase terinspirasi Casino Heist yang disusun dari progres belajarku. Fase 1 aktif mengikuti modul 01-08 saat ini: baca materi storytelling dan perspektif auditor terlebih dahulu, lalu mainkan kode Rust lengkapnya secara lokal.",
    backHome: "Kembali ke Portofolio",
    viewRoadmap: "Buka Log & Roadmap /learn",
    phasesHeading: "Roadmap 5 Fase Playground",
    activePhaseBadge: "Aktif",
    comingSoonBadge: "Coming Soon",
    comingSoonNoticeTitle: "Fase Belum Terbuka",
    comingSoonNoticeBody: "Tantangan interaktif untuk fase ini disiapkan bertahap setelah fondasi Rust Fase 1 selesai agar tiap lab benar-benar mengikuti hasil belajar nyata.",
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
    storyStepBadge: "Langkah 1 · Materi & Storytelling",
    storyIntroHeading: "Latar Cerita Skenario",
    conceptHeading: "Konsep Dasar Rust (Dari Catatan Belajar)",
    auditLensHeading: "Perspektif Keamanan Smart Contract",
    codeStepBadge: "Langkah 2 · Kode Lengkap Siap Dimainkan",
    codeStepLead: "Setelah memahami konsep cerita di atas, salin kode Challenge (main.rs) ke editor lokalmu, kerjakan bagian TODO auditor, dan kompilasi dengan rustc. Tab Defensive Reference menampilkan pola perbaikannya.",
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
    flagFormatError: "Format flag harus FLAG{...} dengan 6-64 karakter alfanumerik, underscore, hyphen, atau titik dua.",
    flagUnconfigured: "Server verifikasi jarak jauh belum dikonfigurasi pada deployment statis ini. Set NEXT_PUBLIC_PLAYGROUND_API untuk memvalidasi flag terhadap verifier eksternal.",
    flagVerified: "Flag terverifikasi oleh server lab.",
    flagRejected: "Flag belum cocok menurut server verifikasi.",
    flagNetworkError: "Gagal menghubungi server verifikasi lab. Pastikan layanan verifier aktif lalu coba lagi.",
    emptyState: "Tidak ada tantangan Fase 1 pada filter ini.",
    phaseSwitchHint: "Pilih fase untuk melihat tantangan aktif atau jadwal Fase 2-5",
  },
  en: {
    pageTag: "/playground",
    title: "Rust & Smart Contract Security Playground.",
    lead: "A 5-phase CTF lab inspired by Casino Heist and grounded in my real study progress. Phase 1 follows modules 01-08: read the storytelling material and auditor perspective first, then compile and play the full Rust challenge locally.",
    backHome: "Back to Portfolio",
    viewRoadmap: "Open /learn Logs & Roadmap",
    phasesHeading: "5-Phase Playground Roadmap",
    activePhaseBadge: "Active",
    comingSoonBadge: "Coming Soon",
    comingSoonNoticeTitle: "Phase Locked (Coming Soon)",
    comingSoonNoticeBody: "Interactive challenges for this phase unlock progressively after Phase 1 Rust fundamentals are completed so every lab stays tied to real study logs.",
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
    storyStepBadge: "Step 1 · Storytelling Material",
    storyIntroHeading: "Scenario Narrative",
    conceptHeading: "Rust Fundamental (From Study Notes)",
    auditLensHeading: "Smart Contract Security Perspective",
    codeStepBadge: "Step 2 · Full Playable Rust Code",
    codeStepLead: "Once you finish the story material above, copy the Challenge Code (main.rs) locally, solve the auditor TODO checks, and compile with rustc. Switch to Defensive Reference to inspect the hardened pattern.",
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
    flagFormatError: "Flag must follow FLAG{...} using 6-64 alphanumeric, underscore, hyphen, or colon characters.",
    flagUnconfigured: "Remote flag verification is not configured on this static deployment. Set NEXT_PUBLIC_PLAYGROUND_API to validate flags against an external verifier.",
    flagVerified: "Flag verified by the lab server.",
    flagRejected: "Flag rejected by the verification server.",
    flagNetworkError: "Unable to reach the lab verification server. Confirm the verifier service is running and retry.",
    emptyState: "No Phase 1 challenges match this filter.",
    phaseSwitchHint: "Select a phase to inspect active labs or Phase 2-5 previews",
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
      id: "Di SolVault CLI versi beta, seorang engineer meninggalkan log diagnostik bergaya catatan 01-Hello-World untuk memantau antrean transaksi. Saat insiden devnet terjadi, analis sadar positional specifier {0}/{1} tertukar sementara format {:x} mencetak nilai internal mentah ke log publik.",
      en: "Inside SolVault CLI beta, an engineer left diagnostic logging adapted from 01-Hello-World notes to inspect queue telemetry. During a devnet incident, analysts noticed swapped positional arguments {0}/{1} alongside {:x} hex specifiers dumping raw internal values into shared logs.",
    },
    learningMaterial: {
      concept: {
        id: "Dalam modul 01-Hello-World, Rust memisahkan Display ({}) dari Debug ({:?}) dan menyediakan positional/named placeholder ({0}, {number:0>5}) serta base formatter ({:b}, {:o}, {:x}). Struct custom seperti SignerSeed(u64) tidak otomatis bisa dicetak dengan {} tanpa trait Display.",
        en: "In module 01-Hello-World, Rust distinguishes Display ({}) from Debug ({:?}) and supports positional or named formatting ({0}, {number:0>5}) plus base specifiers ({:b}, {:o}, {:x}). Custom wrappers like SignerSeed(u64) refuse {} formatting unless Display is explicitly implemented.",
      },
      auditLens: {
        id: "Pada smart contract Solana, makro msg! bekerja mirip println!. Membungkus kunci rahasia atau internal nonce dengan #[derive(Debug)] lalu mencetaknya dengan {:?} atau {:x} bisa membocorkan metadata ke validator log. Sebaliknya, argumen posisi yang tertukar memalsukan status audit.",
        en: "In Solana programs, msg! mirrors Rust formatting rules. Deriving Debug on sensitive structs and logging them with {:?} or {:x} leaks internal metadata to validator logs, while mismatched positional arguments mislead off-chain monitors.",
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
      id: "KuroBank Devnet menyimpan tarif fee tiap tier dalam array [u64; 4] seperti latihan 02-Primitives/array.rs dan mencatat saldo cadangan di variabel u64. Ketika user mengirim indeks tier terlalu besar atau penarikan melampaui saldo, versi release berperilaku liar.",
      en: "KuroBank Devnet keeps fee schedules inside a fixed [u64; 4] slice modeled after 02-Primitives/array.rs and stores pool reserves in a scalar u64. When callers submit an out-of-range tier index or over-withdraw, release builds either panic or wrap.",
    },
    learningMaterial: {
      concept: {
        id: "Dari catatan 02-Primitives, Rust mengunci tipe primitif sejak inisialisasi atau inferensi berikutnya (5i32, 4294967296i64). Pada array/slice, akses langsung tier_fees[idx] memicu panic jika idx >= len(), sedangkan tier_fees.get(idx) mengembalikan Option<&u64> secara aman.",
        en: "From 02-Primitives notes, Rust locks scalar types at annotation or first concrete inference (5i32, 4294967296i64). Direct indexing tier_fees[idx] panics when idx >= len(), whereas tier_fees.get(idx) safely returns Option<&u64>.",
      },
      auditLens: {
        id: "Saat dikompilasi dengan profil release (standar kontrak Solana BPF/SBF), overflow/underflow operator - atau + tidak panic melainkan wrap (0u64 - 1 = u64::MAX). Sementara panic dari slice out-of-bounds bisa memblokir transaksi legitimate (DoS).",
        en: "Under release compilation (default for Solana BPF/SBF builds), bare + and - operators wrap silently instead of panicking (turning underflow into huge balances), while unguarded slice indexing exposes instruction handlers to denial-of-service panics.",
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
      id: "Terinspirasi langsung dari file custom_types_intro.rs milikmu (AccountData, AccountState::Frozen, MAX_FEE = 500), protokol Epoch Custody mengelola akun penyimpanan. Tim dev menambahkan fungsi pencairan darurat tetapi lupa memblokir varian Frozen dan mengabaikan batas konstan MAX_FEE.",
      en: "Directly inspired by your custom_types_intro.rs study file (AccountData, AccountState::Frozen, MAX_FEE = 500), Epoch Custody tracks vault states via custom types. A hotfix added an emergency withdrawal helper but skipped enforcing the Frozen guard and MAX_FEE ceiling.",
    },
    learningMaterial: {
      concept: {
        id: "Modul 03-Custom-Types memadukan struct untuk membungkus field terkait (owner, balance), enum untuk memodelkan status yang saling eksklusif (Active, Frozen(String), Closed), serta const (MAX_FEE: u64 = 500) yang nilainya tetap dan di-inline pada waktu kompilasi.",
        en: "Module 03-Custom-Types pairs structs to group related fields (owner, balance), enums to express mutually exclusive states (Active, Frozen(String), Closed), and compile-time const limits (MAX_FEE: u64 = 500).",
      },
      auditLens: {
        id: "Kesalahan umum dalam kontrak adalah mengganti enum state dengan sekumpulan boolean (is_frozen + is_closed) sehingga muncul kombinasi invalid, atau memperbolehkan penarikan sebelum memeriksa varian enum secara ketat. Konstanta batas fee mencegah parameter admin disetel di luar toleransi.",
        en: "Contracts frequently go wrong when independent booleans replace an enum state machine (allowing contradictory flags) or when withdrawals skip matching the enum state first. Compile-time constants anchor protocol-wide fee ceilings.",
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
      id: "Mengambil ide dari catatan 04-Variable-Bindings (block_height di blok dalam) dan freezing.rs (_mutable_integer = _mutable_integer), BridgeGuard menghitung batas kuota harian di dalam blok verifikasi. Akibat satu keyword let ekstra, pembaruan kuota hanya hidup di blok lokal dan saldo terluar tidak berubah.",
      en: "Inspired by 04-Variable-Bindings (inner-block block_height shadowing) and freezing.rs, BridgeGuard tracks remaining daily quota inside a validation block. One accidental let keyword shadows the mutable binding locally while leaving the outer quota untouched.",
    },
    learningMaterial: {
      concept: {
        id: "Di Rust, deklarasi ulang dengan let di dalam scope {} membuat binding baru (shadowing) tanpa memodifikasi variabel luar, berbeda dengan assignment langsung (var = ...). Pola freezing (let x = x; di blok dalam) membuat data mutable sementara terkunci immutable di bagian kritis.",
        en: "In Rust, re-declaring with let inside {} creates a distinct shadowed binding without touching the outer variable, whereas direct assignment mutates it. Freezing (let x = x; in an inner block) intentionally renders a mutable binding read-only during critical logic.",
      },
      auditLens: {
        id: "Shadowing tidak disengaja di handler multi-blok sangat berbahaya: pengecekan lulus pada variabel lokal baru sementara variabel otoritatif di luar tetap menyimpan nilai lama (misalnya kuota harian tidak pernah berkurang!). Sebaliknya, freezing berguna untuk memastikan validator tidak memodifikasi threshold di tengah audit.",
        en: "Unintentional shadowing inside nested blocks is a subtle audit bug: checks mutate or validate a transient inner binding while the outer authoritative quota never decrements. Conversely, deliberate freezing prevents critical limits from being altered mid-check.",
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
    title: "Silent `as` Truncation & Unit Aliasing",
    summary: {
      id: "Menyingkirkan casting `as` yang memotong bit secara diam-diam (seperti 1000_u32 as u8 -> 232) dan membedakan alias tipe dari unit proteksi sebenarnya.",
      en: "Eliminate silent bitwise truncation via `as` casts (such as 1000_u32 as u8 -> 232) and separate syntactic type aliases from true domain unit safety.",
    },
    story: {
      id: "Mengacu pada eksperimenmu di 05-Types/types_intro.rs (big_number: u32 = 1000 dicasting ke u8 menghasilkan 232, dan type MicroLamports = u64), modul FeeRouter menaruh fee protokol ke integer 8-bit dengan operator `as`, serta menerima nilai lamports mentah tanpa membedakannya dari microlamports.",
      en: "Matching your experiments in 05-Types/types_intro.rs (1000_u32 cast with `as u8` yielding 232 modulo 2^8, plus `type MicroLamports = u64`), FeeRouter narrows fee tiers via `as` and mixes raw u64 aliases across compute-budget functions.",
    },
    learningMaterial: {
      concept: {
        id: "Operator `as` di Rust tidak pernah gagal saat runtime: bila nilai melampaui kapasitas tipe tujuan, bit atas dipotong begitu saja (1000 mod 256 = 232). Sementara `type Alias = u64` hanyalah nama panggilan; compiler tetap menganggapnya u64 biasa.",
        en: "Rust's `as` operator never returns an error on overflow: excess high bits are silently dropped (1000 mod 256 = 232). Meanwhile, `type MicroLamports = u64` is strictly a compiler alias and offers zero protection against passing Lamports where MicroLamports are expected.",
      },
      auditLens: {
        id: "Dalam audit smart contract, `amount as u32` atau `fee as u8` adalah temuan High-Severity klasik karena angka besar dapat menyusut menjadi biaya mendekati nol. Gunakan `u8::try_from(...)` untuk konversi aman dan newtype wrapper `struct MicroLamports(u64)` untuk memisahkan satuan ekonomi.",
        en: "In smart contract audits, narrowing `as` casts (`amount as u32`, `bps as u8`) are classic high-severity bugs because large fees truncate toward zero. Prefer `TryFrom` conversions and distinct newtype structs over bare type aliases.",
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
      id: "Terinspirasi latihanmu di 06-Conversion/try_from_try_into.rs (struct EvenNumber dan TryFrom<i32>), Program Dispatch menerima ukuran lot order dan tag instruksi dari calldata klien. Handler lama memakai konversi diam-diam sehingga nilai ganjil atau negatif berubah jadi instruksi sah.",
      en: "Rooted in your 06-Conversion/try_from_try_into.rs practice (struct EvenNumber implementing TryFrom<i32>), Program Dispatch decodes client order sizes and tags from raw inputs. Older decoding helpers fell back to permissive defaults whenever invalid bytes arrived.",
    },
    learningMaterial: {
      concept: {
        id: "Trait From/Into hanya boleh diimplementasikan jika konversi PASTI valid untuk seluruh nilai input. Ketika ada prasyarat domain (misalnya angka genap, rentang non-nol, atau konversi u64 -> u32), Rust menyediakan TryFrom dan TryInto yang mengembalikan Result<Self, Self::Error>.",
        en: "From/Into should only represent conversions guaranteed valid for every input. When domain invariants exist (such as even lot parity, non-zero bounds, or narrowing u64 to u32), TryFrom and TryInto enforce Result<Self, Self::Error> handling.",
      },
      auditLens: {
        id: "Deserialisasi instruction tag atau payload klien pada smart contract merupakan batas kepercayaan (trust boundary). Jika konversi salah disulap menjadi nilai fallback lewat unwrap_or_default() atau From, penyerang bisa memicu cabang instruksi yang salah tanpa ditolak validator.",
        en: "Instruction payload parsing sits directly on a contract trust boundary. Coercing malformed inputs into fallback defaults via permissive From or unwrap_or_default allows callers to enter unintended execution paths.",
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
      id: "Membedakan statement berakhiran `;` (bernilai unit ()) dengan tail expression di dalam block expressions agar evaluasi risiko dan perhitungan vault tidak hilang.",
      en: "Distinguish semicolon-terminated statements evaluating to unit () from tail expressions inside blocks so risk scores and guard checks are preserved.",
    },
    story: {
      id: "Mengacu pada latihanmu di 07-Expressions/block_expressions.rs (let _luas_lingkaran = { ...; pi * r * 2 };), auditor TreasuryGate meninjau blok kalkulasi margin keamanan. Di cabang lain, statement yang diakhiri titik koma membungkam nilai balik blok menjadi () sehingga hasil pengecekan terbuang.",
      en: "Echoing your 07-Expressions/block_expressions.rs practice (evaluating blocks without a trailing semicolon), TreasuryGate auditors inspect a compound collateral-ratio block. Nearby helper code accidentally adds a semicolon or drops a Result return value, silently yielding unit ().",
    },
    learningMaterial: {
      concept: {
        id: "Hampir semua blok {} di Rust adalah expression yang mengembalikan nilai baris terakhir TANPA titik koma (;). Begitu baris terakhir diberi `;`, blok berubah menjadi statement dan nilainya otomatis menjadi unit `()`.",
        en: "Nearly every {} block in Rust is an expression evaluating to its final item when the trailing semicolon is omitted. Appending `;` converts that final expression into a statement returning unit `()`.",
      },
      auditLens: {
        id: "Dalam review kode audit, ekspresi seperti `checked_sub(...)` yang diakhiri `;` tanpa diikat (`let _ =` atau `?`) atau fungsi helper yang me-return `()` membuat pemanggil mengira verifikasi telah mengembalikan status valid, padahal hasilnya dibuang diam-diam.",
        en: "During audits, trailing semicolons on standalone `Result` expressions or helper blocks accidentally returning `()` mean validations or arithmetic updates are silently dropped while the enclosing instruction continues.",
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
      id: "Mengaudit alur `loop` berlabel ('luar / 'dalam), nilai `break`, dan percabangan otorisasi agar batch settlement tidak berhenti prematur atau meloloskan state salah.",
      en: "Audit labeled loops ('outer / 'inner), break-value propagation, and strict branch guards so settlement batches neither stall nor bypass checks.",
    },
    story: {
      id: "Langsung berakar pada 08-Flow-of-Control/loops.rs ('luar/'dalam, break counter;, dan numbers.iter_mut()), BatchSettler memproses antrean kliring multi-batch. Kesalahan menarget label `break` keluar terlalu dini dari loop luar menyebabkan separuh antrean terlewati tanpa status error.",
      en: "Drawn straight from your 08-Flow-of-Control/loops.rs notes ('luar/'dalam nested labels, break-with-value, and iter_mut()), BatchSettler processes nested clearing queues. Breaking the wrong loop label aborts outer batches silently instead of auditing remaining entries.",
    },
    learningMaterial: {
      concept: {
        id: "Modul 08-Flow-of-Control mengajarkan ekspresi `if/else`, `loop` yang dapat mengembalikan nilai melalui `break counter;`, serta label loop (`'luar: loop { 'dalam: loop { break 'luar; } }`) sebelum berlanjut ke `match` dan `let-else`.",
        en: "Module 08-Flow-of-Control teaches expression-based `if/else`, value-returning `loop { break val; }`, and nested loop labels (`'outer` / `'inner`) ahead of `match` and `let-else` guards.",
      },
      auditLens: {
        id: "Pada loop settlement atau iterasi account di Solana, `break` ke label yang keliru atau percabangan `if/else` tanpa cabang penolakan eksplisit meninggalkan transaksi setengah selesai (`partial execution`) sambil tetap mengembalikan Ok(()).",
        en: "In batch settlement loops or remaining-account iterators on Solana, breaking the wrong loop label or skipping explicit failure branches commits partial state updates while silently returning success.",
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
