$(document).ready(function () {
  const STORAGE_KEY = "eduScheduleData";
  const dayOrder = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  let schedules = [];
  let toastTimer;

  const $body = $("#scheduleBody");
  const $form = $("#scheduleForm");

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char];
    });
  }

  function showToast(message) {
    $("#toast").text(message).addClass("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("#toast").removeClass("show"), 2800);
  }

  function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(schedules));
  }

  function updateStats() {
    const courses = new Set(schedules.map(item => item.course.toLowerCase()));
    const days = new Set(schedules.map(item => item.day));
    const rooms = new Set(schedules.map(item => item.room.toLowerCase()));
    $("#totalMatkul").text(courses.size);
    $("#totalJadwal").text(schedules.length);
    $("#totalHari").text(days.size);
    $("#totalRuang").text(rooms.size);
  }

  function renderSchedules() {
    const keyword = $("#searchInput").val().trim().toLowerCase();
    const selectedDay = $("#dayFilter").val();
    const filtered = schedules.filter(item => {
      const matchKeyword = item.course.toLowerCase().includes(keyword) || item.lecturer.toLowerCase().includes(keyword);
      const matchDay = !selectedDay || item.day === selectedDay;
      return matchKeyword && matchDay;
    }).sort((a, b) => dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day) || a.startTime.localeCompare(b.startTime));

    $body.empty();
    if (filtered.length === 0) {
      $body.append('<tr><td colspan="5" class="empty-state">Tidak ada jadwal yang sesuai dengan pencarian.</td></tr>');
    } else {
      filtered.forEach(item => {
        const row = `
          <tr data-id="${escapeHTML(item.id)}">
            <td class="day-cell"><strong>${escapeHTML(item.day)}</strong><span>${escapeHTML(item.startTime)} – ${escapeHTML(item.endTime)}</span></td>
            <td class="course-cell"><strong>${escapeHTML(item.course)}</strong><span>Perkuliahan reguler</span></td>
            <td class="lecturer-cell">${escapeHTML(item.lecturer)}</td>
            <td><span class="room-pill">${escapeHTML(item.room)}</span></td>
            <td><div class="action-buttons">
              <button class="action-btn edit-btn" data-id="${escapeHTML(item.id)}" title="Edit jadwal" aria-label="Edit jadwal">✎</button>
              <button class="action-btn delete delete-btn" data-id="${escapeHTML(item.id)}" title="Hapus jadwal" aria-label="Hapus jadwal">×</button>
            </div></td>
          </tr>`;
        $body.append(row);
      });
    }
    $("#resultCount").text(filtered.length + " jadwal");
    updateStats();
  }

  function loadSchedules() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        schedules = JSON.parse(saved);
        if (!Array.isArray(schedules)) throw new Error("Format penyimpanan tidak sesuai");
        renderSchedules();
        $("#tableMessage").text("Data dimuat dari penyimpanan browser.");
      } catch (error) {
        schedules = [];
        $("#tableMessage").text("Penyimpanan lokal tidak dapat dibaca.");
      }
    } else {
      fetchJSON();
    }
  }

  // AJAX jQuery: mengambil data awal dari file JSON tanpa reload halaman.
  function fetchJSON() {
    $("#tableMessage").text("Sedang mengambil data jadwal...");
    $.ajax({
      url: "data/jadwal.json",
      method: "GET",
      dataType: "json",
      cache: false,
      success: function (data) {
        schedules = data.map(item => ({...item, id: item.id || String(Date.now() + Math.random())}));
        saveToStorage();
        renderSchedules();
        $("#tableMessage").text("Data awal berhasil dimuat melalui AJAX dari file JSON.");
        showToast("Data jadwal berhasil dimuat.");
      },
      error: function () {
        schedules = [];
        renderSchedules();
        $("#tableMessage").text("Gagal memuat JSON. Jalankan website melalui Live Server atau server lokal.");
        showToast("Gagal memuat data JSON. Periksa server lokal.");
      }
    });
  }

  function clearErrors() {
    $(".field-error").text("");
    $(".form-group input, .form-group select").css("border-color", "");
    $("#formNotice").removeClass("success error").text("");
  }

  function setError(field, message) {
    $("#" + field + "Error").text(message);
    $("#" + field).css("border-color", "#df7777");
  }

  function validateForm(data) {
    let valid = true;
    clearErrors();
    if (!data.course) { setError("course", "Nama mata kuliah wajib diisi."); valid = false; }
    if (!data.lecturer) { setError("lecturer", "Nama dosen wajib diisi."); valid = false; }
    if (!data.day) { setError("day", "Silakan pilih hari perkuliahan."); valid = false; }
    if (!data.room) { setError("room", "Ruang kelas wajib diisi."); valid = false; }
    if (!data.startTime) { setError("startTime", "Jam mulai wajib diisi."); valid = false; }
    if (!data.endTime) { setError("endTime", "Jam selesai wajib diisi."); valid = false; }
    if (data.startTime && data.endTime && data.startTime >= data.endTime) {
      setError("endTime", "Jam selesai harus setelah jam mulai."); valid = false;
    }
    return valid;
  }

  function resetForm() {
    $form[0].reset();
    $("#editId").val("");
    $("#formTitle").text("Tambah Jadwal Baru");
    clearErrors();
  }

  $form.on("submit", function (event) {
    event.preventDefault();
    const data = {
      course: $("#course").val().trim(),
      lecturer: $("#lecturer").val().trim(),
      day: $("#day").val(),
      room: $("#room").val().trim(),
      startTime: $("#startTime").val(),
      endTime: $("#endTime").val()
    };

    if (!validateForm(data)) {
      $("#formNotice").addClass("error").text("Periksa kembali kolom yang ditandai sebelum menyimpan.");
      showToast("Formulir belum lengkap atau tidak valid.");
      return;
    }

    const editId = $("#editId").val();
    if (editId) {
      const index = schedules.findIndex(item => String(item.id) === String(editId));
      if (index !== -1) schedules[index] = {...schedules[index], ...data};
      showToast("Jadwal berhasil diperbarui.");
      $("#formNotice").addClass("success").text("Jadwal berhasil diperbarui.");
    } else {
      schedules.push({...data, id: String(Date.now())});
      showToast("Jadwal baru berhasil ditambahkan.");
      $("#formNotice").addClass("success").text("Jadwal berhasil ditambahkan ke daftar.");
    }

    saveToStorage();
    renderSchedules();
    resetForm();
    $("#formNotice").addClass("success").text(editId ? "Jadwal berhasil diperbarui." : "Jadwal berhasil ditambahkan ke daftar.");
    document.querySelector("#jadwal").scrollIntoView({behavior:"smooth"});
  });

  $("#resetForm").on("click", resetForm);
  $("#searchInput").on("input", renderSchedules);
  $("#dayFilter").on("change", renderSchedules);
  $("#reloadData").on("click", function () {
    if (localStorage.getItem(STORAGE_KEY)) {
      const confirmReload = confirm("Muat ulang data JSON? Data lokal yang sudah diubah akan diganti.");
      if (!confirmReload) return;
      localStorage.removeItem(STORAGE_KEY);
    }
    fetchJSON();
  });

  // Event delegation jQuery .on() untuk tombol yang dibuat secara dinamis.
  $body.on("click", ".delete-btn", function () {
    const id = $(this).data("id");
    if (!confirm("Yakin ingin menghapus jadwal ini?")) return;
    // Hapus baris terpilih dari DOM dengan jQuery .remove().
    $(this).closest("tr").remove();
    schedules = schedules.filter(item => String(item.id) !== String(id));
    saveToStorage();
    renderSchedules();
    showToast("Jadwal berhasil dihapus.");
  });

  $body.on("click", ".edit-btn", function () {
    const id = $(this).data("id");
    const item = schedules.find(schedule => String(schedule.id) === String(id));
    if (!item) return;
    $("#editId").val(item.id);
    $("#course").val(item.course);
    $("#lecturer").val(item.lecturer);
    $("#day").val(item.day);
    $("#room").val(item.room);
    $("#startTime").val(item.startTime);
    $("#endTime").val(item.endTime);
    $("#formTitle").text("Edit Jadwal Perkuliahan");
    clearErrors();
    $("#tambah").get(0).scrollIntoView({behavior:"smooth"});
    $("#course").trigger("focus");
  });

  // Contoh dua event jQuery tambahan dan efek tampilan.
  $(".help-card").on("mouseenter", function () { $(this).stop(true).animate({opacity:0.82}, 150); });
  $(".help-card").on("mouseleave", function () { $(this).stop(true).animate({opacity:1}, 150); });
  $(".info-strip").on("dblclick", function () { $(this).find("p").slideToggle(180); });

  // DOM + event handling JavaScript murni.
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function () {
      document.querySelectorAll(".nav-link").forEach(item => item.classList.remove("active"));
      this.classList.add("active");
      document.getElementById("sidebar").classList.remove("open");
    });
  });

  document.getElementById("menuToggle").addEventListener("click", function () {
    document.getElementById("sidebar").classList.toggle("open");
  });

  // Efek jQuery slide pada pesan informasi menggunakan tombol navigasi Informasi.
  $(".nav-link[href='#informasi']").on("click", function () {
    $(".info-strip").hide().fadeIn(350);
  });

  loadSchedules();
});
