// public/back/js/dashboard-charts.js

// Variabel Global untuk menyimpan instance chart
let pageVisitorChart;
let postsChart;
let currentPageVisitorRange = "day";
let currentPostsRange = "monthly"; // default 'Tahun Ini'

// Palet warna yang akan digunakan (4 bar + 1 line)
const colorsPalette = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#6366F1"]; // Biru, Hijau, Kuning, Merah, Ungu (Total)

// =========================================================================
// --- 1. CHART KUNJUNGAN HALAMAN WEBSITE (COMBINATION BAR + LINE) ---
// =========================================================================

function initPageVisitorChart(series, categories, range) {
    // LOGIKA PENTING: Menghitung Total dan Mengatur Tipe Series

    // 1. Hitung total kunjungan per kategori (sum dari semua series bar)
    const totalData = categories.map((_, index) => {
        // Hanya sum data yang ada (4 series bar)
        return series.reduce(
            (sum, currentSeries) => sum + (currentSeries.data[index] || 0),
            0
        );
    });

    // 2. Buat series BARU (gabungan Bar Chart untuk 4 halaman + Line Chart untuk Total)
    const combinedSeries = series.map((s) => ({
        name: s.name,
        type: "column", // Jenis Bar Chart (Column)
        data: s.data,
        color:
            s.name === "Home"
                ? colorsPalette[0]
                : s.name === "Jadwal"
                ? colorsPalette[1]
                : s.name === "Q&A"
                ? colorsPalette[2]
                : colorsPalette[3], // Postingan
    }));

    // 3. Tambahkan Total Series (Line Chart) sebagai series terakhir
    combinedSeries.push({
        name: "Total Kunjungan",
        type: "line", // Jenis Line Chart
        data: totalData,
        color: colorsPalette[4], // Warna Ungu
        stroke: { width: 3, curve: "smooth" }, // Diperjelas menjadi 3

        // PENTING: Atur marker (titik data) di sini untuk memastikan hanya garis total yang memiliki titik besar
        marker: {
            size: 5, // Ukuran marker lebih besar agar terlihat
            strokeWidth: 0,
            hover: { size: 7 },
        },
    });

    const options = {
        series: combinedSeries,
        chart: {
            type: "line",
            height: "350px",
            stacked: false,
            toolbar: { show: true },
            zoom: { enabled: true },
        },
        colors: colorsPalette,
        stroke: {
            // Perhatikan: Karena marker dan stroke width sudah diatur di series masing-masing,
            // properti global ini bisa disederhanakan/dihapus jika tidak ada kebutuhan spesifik.
            width: [0, 0, 0, 0, 3], // Hanya series ke-5 (Total) yang memiliki lebar 3
            curve: "smooth",
        },
        plotOptions: {
            bar: {
                columnWidth: "75%",
                endingShape: "rounded",
            },
        },
        dataLabels: {
            enabled: true, // AKTIFKAN DATA LABEL SECARA GLOBAL
            enabledOnSeries: [4], // TAMPILKAN HANYA PADA SERIES INDEX 4 (Total Kunjungan)
            formatter: function (val) {
                return val.toLocaleString(); // Format nilai (misal: 1,234)
            },

            style: {
                fontSize: "11px",
                padding: 4,
                colors: [colorsPalette[4]], // Warna label mengikuti warna garis Total
            },
        },
        markers: {
            // Marker global (diabaikan jika sudah diatur per series)
            size: 0,
        },
        xaxis: {
            categories: categories,
            labels: {
                style: { colors: "var(--netus-gray-600)", fontSize: "12px" },
            },
            axisBorder: { show: false },
            axisTicks: { show: false },
        },
        yaxis: {
            labels: {
                style: { colors: "var(--netus-gray-600)", fontSize: "12px" },
                formatter: function (val) {
                    return val.toLocaleString();
                },
            },
        },
        tooltip: {
            shared: true,
            intersect: false,
            y: {
                formatter: function (val) {
                    return val.toLocaleString() + " kunjungan";
                },
            },
        },
        grid: {
            borderColor: "rgba(var(--netus-dark-rgb), 0.2)",
            strokeDashArray: 3,
            padding: { top: 20, right: 10, bottom: 0, left: 10 },
        },
        legend: {
            position: "top",
            horizontalAlign: "left",
            offsetX: 40,
        },
    };

    if (pageVisitorChart) {
        pageVisitorChart.destroy();
    }
    pageVisitorChart = new ApexCharts(
        document.querySelector("#pageVisitorChart"),
        options
    );
    pageVisitorChart.render();
}

// Fungsi untuk mengganti rentang waktu chart kunjungan halaman
window.changePageVisitorTimeRange = function (range, event) {
    currentPageVisitorRange = range;

    // Update active tab
    document
        .querySelectorAll(".chart-card .chart-tabs .tab-item")
        .forEach((tab) => {
            tab.classList.remove("active");
        });
    event.target.classList.add("active");

    let series, categories;

    switch (range) {
        case "day":
            series = window.hourlyPageData;
            categories = window.hourlyLabels;
            break;
        case "month":
            series = window.pageTypesSeries;
            categories = window.last30DaysLabels;
            break;
        case "year":
            series = window.yearPageTypesSeries;
            categories = window.yearToDateLabels;
            break;
        case "5years":
            series = window.fiveYearsPageTypesSeries;
            categories = window.fiveYearsLabels;
            break;
    }

    initPageVisitorChart(series, categories, range);
};

// =========================================================================
// --- 2. CHART STATISTIK POSTINGAN (Bar Chart) ---
// =========================================================================

function initPostsChart(data, categories) {
    const options = {
        series: [
            {
                name: "Postingan",
                data: data,
            },
        ],
        chart: {
            type: "bar",
            height: "350px", // Sesuaikan tinggi
            toolbar: { show: true },
            zoom: { enabled: true },
        },
        colors: [colorsPalette[4]],
        plotOptions: {
            bar: {
                borderRadius: 6,
                columnWidth: "45%",
                distributed: false,
                dataLabels: { position: "top" },
            },
        },
        dataLabels: {
            enabled: true,
            formatter: function (val) {
                return val;
            },
            offsetY: -20,
            style: { fontSize: "12px", colors: ["var(--netus-primary)"] },
        },
        xaxis: {
            categories: categories,
            labels: {
                style: { colors: "var(--netus-gray-600)", fontSize: "12px" },
            },
            axisBorder: { show: false },
            axisTicks: { show: false },
        },
        yaxis: {
            labels: {
                style: { colors: "var(--netus-gray-600)", fontSize: "12px" },
            },
        },
        tooltip: {
            y: {
                formatter: function (val) {
                    return val + " postingan";
                },
            },
        },
        grid: {
            borderColor: "rgba(0, 0, 0, 0.05)",
            strokeDashArray: 3,
            padding: { top: 20, right: 10, bottom: 0, left: 10 },
        },
    };

    if (postsChart) {
        postsChart.updateOptions(options);
    } else {
        postsChart = new ApexCharts(
            document.querySelector("#postsChart"),
            options
        );
        postsChart.render();
    }
}

// Fungsi untuk mengganti rentang waktu chart postingan
window.changePostsRange = function (range, element) {
    currentPostsRange = range;

    // Update active tab
    document.querySelectorAll(".chart-tabs .tab-item").forEach((tab) => {
        tab.classList.remove("active");
    });
    element.classList.add("active");

    let data, categories;

    switch (range) {
        case "monthly":
            data = window.monthlyPosts;
            categories = window.monthlyLabels;
            break;
        case "yearly":
            data = window.yearlyPosts;
            categories = window.yearlyLabels;
            break;
    }

    initPostsChart(data, categories, range);
};

// =========================================================================
// --- 3. INISIALISASI & AUTO-REFRESH ---
// =========================================================================

document.addEventListener("DOMContentLoaded", function () {
    // 1. Inisialisasi Chart Kunjungan Halaman Website
    if (document.querySelector("#pageVisitorChart")) {
        // Set tab 'Hari Ini' aktif
        document
            .querySelector("#pageVisitorChart")
            .closest(".chart-card")
            .querySelectorAll(".chart-tabs .tab-item")[0]
            .classList.add("active");

        initPageVisitorChart(window.hourlyPageData, window.hourlyLabels, "day");
    }

    // 2. Inisialisasi Posts Chart
    if (document.querySelector("#postsChart")) {
        // Set tab 'Tahun Ini' aktif
        document
            .querySelector("#postsChart")
            .closest(".chart-card")
            .querySelectorAll(".chart-tabs .tab-item")[0]
            .classList.add("active");

        initPostsChart(window.monthlyPosts, window.monthlyLabels);
    }

    // 3. Auto-refresh data setiap 5 menit (300000 ms)
    setInterval(function () {
        fetch("/admin/dashboard/stats") // Pastikan endpoint ini mengembalikan JSON data baru
            .then((response) => response.json())
            .then((data) => {
                // Update Visitor Count Card (Stat Card)
                const statValueElement = document.querySelector(
                    ".stat-card .stat-value"
                );
                if (statValueElement) {
                    statValueElement.textContent =
                        data.todayViews.toLocaleString();
                }

                const increaseElement =
                    document.querySelector(".stat-card small");
                if (increaseElement) {
                    increaseElement.className =
                        "text-" +
                        (data.dailyIncrease >= 0 ? "success" : "danger");
                    increaseElement.innerHTML =
                        '<i class="fas fa-arrow-' +
                        (data.dailyIncrease >= 0 ? "up" : "down") +
                        '"></i> ' +
                        Math.abs(data.dailyIncrease) +
                        "% dari kemarin";
                }

                // Update Chart Kunjungan Halaman jika sedang melihat data 'Hari Ini'
                if (currentPageVisitorRange === "day" && pageVisitorChart) {
                    // Kita asumsikan data.hourlyPageData di endpoint /stats sudah diperbarui
                    const newHourlyPageData = data.hourlyPageData;
                    const categories = window.hourlyLabels;

                    // Hitung ulang combined series
                    const newTotalData = categories.map((_, index) => {
                        return newHourlyPageData.reduce(
                            (sum, currentSeries) =>
                                sum + (currentSeries.data[index] || 0),
                            0
                        );
                    });

                    const newCombinedSeries = newHourlyPageData.map((s) => ({
                        name: s.name,
                        type: "column",
                        data: s.data,
                        color:
                            s.name === "Home"
                                ? colorsPalette[0]
                                : s.name === "Jadwal"
                                ? colorsPalette[1]
                                : s.name === "Q&A"
                                ? colorsPalette[2]
                                : colorsPalette[3],
                    }));
                    newCombinedSeries.push({
                        name: "Total Kunjungan",
                        type: "line",
                        data: newTotalData,
                        color: colorsPalette[4],
                        stroke: { width: 3, curve: "smooth" },
                        marker: { size: 5 },
                    });

                    pageVisitorChart.updateSeries(newCombinedSeries);
                }
            });
    }, 300000); // 5 menit
});

// =========================================================================
// --- 4. EXPORT FUNCTIONS ---
// =========================================================================

window.exportPageVisitorChart = function () {
    console.log(
        `Exporting Page Visitor Chart data for range: ${currentPageVisitorRange}`
    );
    // Logika export chart yang sebenarnya (menggunakan ApexCharts export methods)
};

window.exportPostsChart = function () {
    console.log(`Exporting Posts Chart data for range: ${currentPostsRange}`);
    // Logika export chart yang sebenarnya
};

// BARU: Fungsi untuk Ekspor Data Tabel Kunjungan
window.exportVisitorTable = function () {
    const labels = window.last30DaysLabels;

    // Asumsi urutan series: [Home, Jadwal, Q&A, Postingan]
    const homeData = window.pageTypesSeries[0].data;
    const jadwalData = window.pageTypesSeries[1].data;
    const helpdeskData = window.pageTypesSeries[2].data;
    const postinganData = window.pageTypesSeries[3].data;

    let csvContent =
        "Tanggal,Home,Jadwal,Heldesk (Q&A),Postingan,Jumlah Kunjungan\n";

    for (let i = 0; i < labels.length; i++) {
        const total =
            homeData[i] + jadwalData[i] + helpdeskData[i] + postinganData[i];
        const row = [
            labels[i],
            homeData[i],
            jadwalData[i],
            helpdeskData[i],
            postinganData[i],
            total,
        ].join(",");
        csvContent += row + "\n";
    }

    // Logika untuk mendownload file CSV
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", "detail_kunjungan_30_hari.csv");
        link.style.visibility = "hidden";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        console.log("Exporting Visitor Table data (30 days) to CSV...");
    }
};
