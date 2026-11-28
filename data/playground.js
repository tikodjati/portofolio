export const PLAYGROUND_COPY = {
  id: {
    eyebrow: "/playground",
    title: "Rust & Smart Contract Security Playground",
    intro:
      "Area latihan interaktif bergaya challenge CTF untuk mempelajari fundamental bahasa Rust sekaligus perspektif keamanan audit smart contract Solana. Bandingkan pola rentan dan mitigasi defensif, pelajari mekanisme kompilatornya, lalu verifikasi flag dari lab lokalmu.",
    progressLabel: "Progres tinjauan lokal",
    tierFilterLabel: "Filter tingkat tantangan",
    tiers: [
      { id: "all", label: "Semua (8)" },
      { id: "Basic", label: "Basic (3)" },
      { id: "Intermediate", label: "Intermediate (3)" },
      { id: "Auditor", label: "Auditor (2)" },
    ],
    emptyTitle: "Tidak ada tantangan pada filter ini",
    emptyHint: "Pilih filter lain atau reset untuk menampilkan semua tantangan.",
    resetFilter: "Tampilkan semua tantangan",
    reviewedBadge: "Ditinjau",
    unreviewedBadge: "Belum ditinjau",
    openChallenge: "Buka workbench",
    backToGrid: "Kembali ke daftar tantangan",
    workbenchEyebrow: "Workbench Tantangan",
    objectiveLabel: "Objektif Belajar",
    patternGroupLabel: "Mode tinjauan kode",
    vulnerableTab: "Pola Rentan",
    defensiveTab: "Perbaikan Defensif",
    copyCode: "Salin kode",
    copiedCode: "Tersalin",
    learningSummary: "Materi Belajar & Mekanisme Keamanan",
    relatedModuleLabel: "Terkait modul /learn",
    markReviewed: "Tandai selesai dipelajari",
    unmarkReviewed: "Batalkan tanda selesai",
    flagSectionTitle: "Verifikasi Flag Lab Lokal",
    flagSectionNote:
      "Jalankan uji lokal di direktori Cargo/Rust-mu untuk membuktikan pemahaman, lalu masukkan flag ke verifier (endpoint opsional NEXT_PUBLIC_PLAYGROUND_API).",
    flagLabel: "Masukkan Flag",
    flagPlaceholder: "<conceptual_placeholder>",
    submitFlag: "Verifikasi Flag",
    verifyingFlag: "Memeriksa flag...",
    flagErrorEmpty: "Masukkan string flag terlebih dahulu sebelum mengirim.",
    flagErrorFormat: "Format flag harus diawali FLAG{...} tanpa spasi kosong di tepi.",
    flagUnconfigured:
      "Server verifier belum dikonfigurasi pada build statis ini (NEXT_PUBLIC_PLAYGROUND_API kosong). Gunakan tombol 'Tandai selesai dipelajari' untuk mencatat progres lokalmu.",
    flagNetworkError: "Gagal menghubungi endpoint verifier. Periksa koneksi atau konfigurasi API.",
  },
  en: {
    eyebrow: "/playground",
    title: "Rust & Smart Contract Security Playground",
    intro:
      "Interactive CTF-style challenge workbench for learning Rust programming fundamentals alongside a Solana smart contract security audit lens. Compare vulnerable patterns against defensive Rust fixes, inspect compiler behavior, and submit flags from your local lab.",
    progressLabel: "Local review progress",
    tierFilterLabel: "Filter challenge tier",
    tiers: [
      { id: "all", label: "All (8)" },
      { id: "Basic", label: "Basic (3)" },
      { id: "Intermediate", label: "Intermediate (3)" },
      { id: "Auditor", label: "Auditor (2)" },
    ],
    emptyTitle: "No challenges match this tier",
    emptyHint: "Choose another tier or reset to display all 8 challenges.",
    resetFilter: "Show all challenges",
    reviewedBadge: "Reviewed",
    unreviewedBadge: "Unstarted",
    openChallenge: "Open workbench",
    backToGrid: "Back to challenges",
    workbenchEyebrow: "Challenge Workbench",
    objectiveLabel: "Learning Objective",
    patternGroupLabel: "Code review view",
    vulnerableTab: "Vulnerable Pattern",
    defensiveTab: "Defensive Fix",
    copyCode: "Copy code",
    copiedCode: "Copied",
    learningSummary: "Learning Material & Security Mechanism",
    relatedModuleLabel: "Related /learn module",
    markReviewed: "Mark as reviewed",
    unmarkReviewed: "Clear reviewed mark",
    flagSectionTitle: "Local Lab Flag Verification",
    flagSectionNote:
      "Run the local Cargo test in your Rust workspace, then submit the resulting flag to a configured verifier endpoint (optional NEXT_PUBLIC_PLAYGROUND_API).",
    flagLabel: "Flag Value",
    flagPlaceholder: "<conceptual_placeholder>",
    submitFlag: "Verify Flag",
    verifyingFlag: "Verifying flag...",
    flagErrorEmpty: "Enter a flag value before submitting.",
    flagErrorFormat: "Flag must follow the FLAG{...} format without leading or trailing spaces.",
    flagUnconfigured:
      "No remote verifier endpoint is configured in this static export (NEXT_PUBLIC_PLAYGROUND_API is unset). Use 'Mark as reviewed' to track your local study progress.",
    flagNetworkError: "Could not reach the verifier endpoint. Check your network or API URL.",
  },
};

export const PLAYGROUND_CHALLENGES = [
  {
    id: "primitives-checked-math",
    num: "01",
    tier: "Basic",
    moduleRef: "02-Primitives",
    moduleAnchor: "/learn#module-02",
    title: "Arithmetic Overflow & Checked Bounds",
    summary: {
      id: "Memahami perbedaan perilaku aritmatika integer unsigned pada mode debug dan release di Rust.",
      en: "Understand how unsigned integer arithmetic differs between Rust debug and release builds.",
    },
    objective: {
      id: "Identifikasi risiko pengurangan saldo tanpa pemeriksaan batas serta terapkan operasi aritmatika aman.",
      en: "Identify unchecked balance subtraction risks and apply safe checked arithmetic.",
    },
    mechanism: {
      id: "Pada mode debug Rust akan memicu panic saat integer mengalami underflow atau overflow, tetapi pada kompilasi --release nilainya membungkus secara diam-diam (wrap-around). Menggunakan metode .checked_sub() atau .checked_add() mengembalikan Option sehingga kegagalan batas angka dapat ditolak secara eksplisit.",
      en: "In debug builds Rust panics on integer underflow or overflow, whereas --release builds silently wrap around via two's complement arithmetic. Using .checked_sub() or .checked_add() returns an Option so out-of-bounds transitions can fail explicitly.",
    },
    vulnerableCode: `pub fn withdraw_unchecked(vault_balance: u64, amount: u64) -> u64 {
    // In --release mode without overflow-checks, underflow wraps silently
    vault_balance - amount
}`,
    defensiveCode: `pub fn withdraw_checked(vault_balance: u64, amount: u64) -> Result<u64, &'static str> {
    vault_balance
        .checked_sub(amount)
        .ok_or("Insufficient vault balance")
}`,
    localCommand: "cargo test --package web3_prereq_lab checked_math",
  },
  {
    id: "casting-truncation",
    num: "02",
    tier: "Basic",
    moduleRef: "05-Types / 06-Conversion",
    moduleAnchor: "/learn#module-06",
    title: "Type Casting Truncation vs TryFrom",
    summary: {
      id: "Membedakan konversi paksa menggunakan kata kunci `as` dengan trait fallible `TryFrom` / `TryInto`.",
      en: "Contrast unchecked `as` downcasting against fallible `TryFrom` and `TryInto` conversions.",
    },
    objective: {
      id: "Cegah pemotongan bit diam-diam saat mengonversi tipe integer lebar ke tipe yang lebih sempit.",
      en: "Prevent silent upper-bit truncation when narrowing wide integer types.",
    },
    mechanism: {
      id: "Kata kunci `as` di Rust melakukan pemotongan bit secara diam-diam ketika nilai u64 melebihi kapasitas maksimum u32, sehingga nilai besar berubah menjadi angka kecil. Trait u32::try_from() memeriksa rentang nilai secara runtime dan mengembalikan Result::Err jika batas terlampaui.",
      en: "The `as` operator silently drops upper bits when casting a u64 larger than u32::MAX, turning large amounts into smaller numbers. Calling u32::try_from() enforces a runtime range check and returns Result::Err whenever the value does not fit.",
    },
    vulnerableCode: `pub fn parse_limit_lossy(raw_lamports: u64) -> u32 {
    // Upper 32 bits are discarded without warning
    raw_lamports as u32
}`,
    defensiveCode: `use std::convert::TryFrom;

pub fn parse_limit_safe(raw_lamports: u64) -> Result<u32, &'static str> {
    u32::try_from(raw_lamports).map_err(|_| "Value exceeds u32 maximum")
}`,
    localCommand: "rustc Learn/1-Rust-Programming-Fundamentals/06-Conversion/2-TryFrom-and-TryInto/try_from_try_into.rs",
  },
  {
    id: "shadowing-scope",
    num: "03",
    tier: "Basic",
    moduleRef: "04-Variable-Bindings",
    moduleAnchor: "/learn#module-04",
    title: "Variable Shadowing & Scope Isolation",
    summary: {
      id: "Melihat bagaimana deklarasi ulang `let` di dalam blok dalam menutupi variabel luar tanpa mengubah nilainya.",
      en: "Observe how inner `let` re-declarations shadow outer bindings without mutating outer state.",
    },
    objective: {
      id: "Temukan kesalahan logika ketika penyesuaian biaya terjadi pada variabel bayangan alih-alih nilai aktif.",
      en: "Spot logic bugs where fee updates write to a shadowed binding instead of the active state.",
    },
    mechanism: {
      id: "Variable shadowing mengizinkan pendeklarasian variabel baru dengan nama yang sama di dalam scope terdalam sehingga nilai luar tetap tidak berubah setelah blok berakhir. Penamaan variabel yang berbeda serta pengembalian nilai langsung dari ekspresi blok mencegah state lama tetap terpakai secara keliru.",
      en: "Variable shadowing lets an inner block declare a distinct binding with the same identifier, leaving the outer variable untouched once the inner scope exits. Distinct variable names and returning the computed value directly from the block prevent stale outer values from persisting.",
    },
    vulnerableCode: `pub fn compute_fee(base_fee: u64, is_priority: bool) -> u64 {
    let fee = base_fee;
    if is_priority {
        let fee = fee + 100; // Shadows outer \`fee\` only inside this block
        let _ = fee;
    }
    fee
}`,
    defensiveCode: `pub fn compute_fee_safe(base_fee: u64, is_priority: bool) -> Result<u64, &'static str> {
    if is_priority {
        base_fee.checked_add(100).ok_or("Fee overflow")
    } else {
        Ok(base_fee)
    }
}`,
    localCommand: "rustc Learn/1-Rust-Programming-Fundamentals/04-Variable-Bindings/2-Scope-and-Shadowing/scope_and_shadowing.rs",
  },
  {
    id: "semicolon-unit-trap",
    num: "04",
    tier: "Intermediate",
    moduleRef: "07-Expressions",
    moduleAnchor: "/learn#module-07",
    title: "Block Expressions & Semicolon Suppression",
    summary: {
      id: "Mengetahui efek tanda titik koma pada baris ekor blok yang mengubah nilai ekspresi menjadi tipe unit `()`.",
      en: "Inspect how trailing semicolons inside blocks suppress expression values into unit `()`.",
    },
    objective: {
      id: "Pastikan fungsi pemeriksa mengembalikan Result secara eksplisit dan tidak menekan hasil validasi.",
      en: "Ensure verification helpers propagate Result explicitly rather than returning suppressed `()`.",
    },
    mechanism: {
      id: "Di Rust, menambahkan titik koma di baris terakhir sebuah blok mengubah ekspresi penghasil nilai menjadi statement yang mengevaluasi ke tipe unit (). Pada fungsi validasi keamanan, auditor memastikan setiap cabang pemeriksaan benar-benar mengembalikan Result<T, E> dan meneruskan kegagalan memakai operator ?.",
      en: "Adding a trailing semicolon on a block's final line turns a value-producing tail expression into a statement evaluating to unit (). Auditors verify that guard helpers return Result<T, E> and propagate failures with `?` instead of discarding check outcomes.",
    },
    vulnerableCode: `pub fn validate_amount(amount: u64) -> Result<(), &'static str> {
    let _checked = {
        if amount == 0 {
            Err("Zero amount"); // Suppressed statement; block returns ()
        }
    };
    Ok(())
}`,
    defensiveCode: `pub fn validate_amount_safe(amount: u64) -> Result<(), &'static str> {
    if amount == 0 {
        return Err("Zero amount");
    }
    Ok(())
}`,
    localCommand: "rustc Learn/1-Rust-Programming-Fundamentals/07-Expressions/expressions_intro.rs",
  },
  {
    id: "enum-wildcard-bypass",
    num: "05",
    tier: "Intermediate",
    moduleRef: "03-Custom-Types / 08-Flow-of-Control",
    moduleAnchor: "/learn#module-08",
    title: "Exhaustive Enum Match vs Wildcard",
    summary: {
      id: "Menganalisis risiko cabang wildcard `_ =>` pada pencocokan status akun berbasis enum.",
      en: "Analyze why wildcard `_ =>` branches undermine exhaustive state checks on account enums.",
    },
    objective: {
      id: "Hilangkan catch-all wildcard pada logika otorisasi agar varian enum baru tidak ikut lolos.",
      en: "Eliminate catch-all wildcards in authorization checks so new enum variants fail closed.",
    },
    mechanism: {
      id: "Cabang wildcard _ => menerima seluruh varian enum yang tidak disebut secara eksplisit, termasuk status baru seperti Closed atau Uninitialized yang ditambahkan di pembaruan berikutnya. Dengan menuliskan semua varian enum di dalam match, kompilator Rust akan menolak build jika ada status baru yang belum ditangani.",
      en: "A wildcard _ => branch silently accepts every unlisted enum variant, including future states such as Closed or Uninitialized added in later upgrades. Matching every enum variant explicitly makes the Rust compiler enforce handling of new states at compile time.",
    },
    vulnerableCode: `pub enum AccountStatus { Uninitialized, Active, Frozen, Closed }

pub fn can_withdraw(status: AccountStatus) -> bool {
    match status {
        AccountStatus::Frozen => false,
        _ => true, // Uninitialized and Closed also pass
    }
}`,
    defensiveCode: `pub enum AccountStatus { Uninitialized, Active, Frozen, Closed }

pub fn can_withdraw_strict(status: AccountStatus) -> bool {
    match status {
        AccountStatus::Active => true,
        AccountStatus::Uninitialized | AccountStatus::Frozen | AccountStatus::Closed => false,
    }
}`,
    localCommand: "rustc Learn/1-Rust-Programming-Fundamentals/08-Flow-of-Control/flow_control_intro.rs",
  },
  {
    id: "let-else-guard",
    num: "06",
    tier: "Intermediate",
    moduleRef: "08-Flow-of-Control",
    moduleAnchor: "/learn#module-08",
    title: "Fail-Closed Guard Clauses with let-else",
    summary: {
      id: "Mengganti blok `if let` bersarang dengan `let-else` agar jalur gagal wajib keluar lebih awal.",
      en: "Replace nested `if let` blocks with diverging `let-else` guards for fail-closed checks.",
    },
    objective: {
      id: "Terapkan guard `let-else` untuk memastikan instruksi berhenti saat authority opsional bernilai None.",
      en: "Apply `let-else` so handlers exit immediately whenever an optional authority is missing.",
    },
    mechanism: {
      id: "Pola if let bersarang tanpa cabang else mudah menyebabkan instruksi tetap berjalan saat kondisi autentikasi gagal. Konstruksi let-else memaksa blok else melakukan diverge (return Err atau ?), sehingga kode di bawahnya hanya dapat dieksekusi bila validasi sukses.",
      en: "Nested if let blocks without explicit else returns can accidentally let execution fall through when authentication fails. A let-else statement requires the else branch to diverge via return or ?, guaranteeing the code below only runs when validation succeeds.",
    },
    vulnerableCode: `pub fn authorize_action(signer: Option<&str>) -> Result<(), &'static str> {
    if let Some(key) = signer {
        if key == "admin" {
            return Ok(());
        }
    }
    // Easy to overlook when nested checks grow
    Ok(())
}`,
    defensiveCode: `pub fn authorize_action_safe(signer: Option<&str>) -> Result<(), &'static str> {
    let Some(key) = signer else {
        return Err("Missing signer");
    };
    if key != "admin" {
        return Err("Unauthorized signer");
    }
    Ok(())
}`,
    localCommand: "rustc Learn/1-Rust-Programming-Fundamentals/08-Flow-of-Control/5-Let-Else/README.md",
  },
  {
    id: "mutable-aliasing-check",
    num: "07",
    tier: "Auditor",
    moduleRef: "15-Scoping-Rules",
    moduleAnchor: "/learn#module-15",
    title: "Borrowing & Duplicate Account Aliasing",
    summary: {
      id: "Memahami batas jaminan borrow checker `&mut` versus duplikasi referensi akun pada input eksternal.",
      en: "Understand where Rust's `&mut` borrow rules stop and explicit key-uniqueness checks are required.",
    },
    objective: {
      id: "Cegah mutasi ganda ketika dua parameter akun merujuk ke identitas public key yang sama.",
      en: "Prevent double-mutation accounting errors when two account inputs share the same key.",
    },
    mechanism: {
      id: "Borrow checker Rust melarang dua referensi &mut menunjuk ke objek memori yang sama, namun pada kontrak Solana dua wrapper akun berbeda dapat merujuk pada alamat public key yang identik. Auditor selalu memeriksa adanya constraint atau validasi eksplisit key_from != key_to sebelum memperbarui saldo kedua akun.",
      en: "Rust's borrow checker forbids two simultaneous &mut borrows of the same variable, yet separate Solana account wrappers can still point to the same underlying address. Auditors verify explicit uniqueness checks (such as key_from != key_to) before updating balances across paired accounts.",
    },
    vulnerableCode: `pub struct Vault { pub key: &'static str, pub balance: u64 }

pub fn transfer_unchecked(from: &mut Vault, to: &mut Vault, amt: u64) {
    // If two separate structs hold identical keys, accounting breaks
    from.balance -= amt;
    to.balance += amt;
}`,
    defensiveCode: `pub struct Vault { pub key: &'static str, pub balance: u64 }

pub fn transfer_safe(from: &mut Vault, to: &mut Vault, amt: u64) -> Result<(), &'static str> {
    if from.key == to.key {
        return Err("Duplicate mutable account");
    }
    from.balance = from.balance.checked_sub(amt).ok_or("Insufficient funds")?;
    to.balance = to.balance.checked_add(amt).ok_or("Balance overflow")?;
    Ok(())
}`,
    localCommand: "cargo test --package web3_prereq_lab aliasing_guard",
  },
  {
    id: "panic-free-error-handling",
    num: "08",
    tier: "Auditor",
    moduleRef: "18-Error-Handling",
    moduleAnchor: "/learn#module-18",
    title: "Panic-Free Parsing & DoS Prevention",
    summary: {
      id: "Menghindari `.unwrap()` pada parsing input eksternal agar transaksi gagal secara deterministik lewat `Result`.",
      en: "Avoid `.unwrap()` on untrusted input so failures return typed `Result` errors cleanly.",
    },
    objective: {
      id: "Ganti panggilan `.unwrap()` yang memicu panic dengan penanganan error terstruktur berbasis `?`.",
      en: "Replace panic-inducing `.unwrap()` calls with structured `?` error propagation.",
    },
    mechanism: {
      id: "Memanggil .unwrap() atau .expect() pada data masukan pengguna menyebabkan program mengalami panic tak tertangani, yang dapat dimanfaatkan untuk memblokir pemrosesan transaksi (Denial of Service). Mengembalikan tipe error kustom melalui Result dan operator ? menjaga eksekusi kontrak tetap deterministik.",
      en: "Calling .unwrap() or .expect() on external input triggers an unhandled panic that aborts execution and can lock shared workflows (Denial of Service). Propagating typed errors with Result and `?` keeps contract execution predictable and recoverable.",
    },
    vulnerableCode: `pub fn parse_fee_bps(raw: &str) -> u16 {
    // Panics on malformed non-numeric input
    raw.parse::<u16>().unwrap()
}`,
    defensiveCode: `pub fn parse_fee_bps_safe(raw: &str) -> Result<u16, &'static str> {
    let bps = raw.parse::<u16>().map_err(|_| "Invalid BPS integer")?;
    if bps > 10_000 {
        return Err("BPS exceeds 100%");
    }
    Ok(bps)
}`,
    localCommand: "cargo test --package web3_prereq_lab error_handling",
  },
];
