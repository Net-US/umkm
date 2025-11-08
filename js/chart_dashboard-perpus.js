// Variable global untuk menyimpan instance chart
let tahunTerbitChart,
    visitorChart,
    placeChart,
    prodiPerpusChart,
    prodiCoWorkingChart;

// Palet warna kustom
const colorsPalette = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#6B7280"];

// --- Fungsi untuk Chart Distribusi Buku Berdasarkan Tahun Terbit ---
function initTahunTerbitChart(data) {
    const options = {
        series: data.series,
        chart: {
            type: "pie",
            height: 400,
        },
        labels: data.labels,
        colors: colorsPalette,
        dataLabels: {
            enabled: true,
            formatter: function (val, opts) {
                let count = opts.w.globals.series[opts.seriesIndex];
                return `${count} buku`;
            },
        },
        legend: {
            position: "bottom",
        },
        tooltip: {
            y: {
                formatter: function (value) {
                    return `${value} buku (${(
                        (value / data.total) *
                        100
                    ).toFixed(1)}%)`;
                },
            },
        },
    };
    if (tahunTerbitChart) {
        tahunTerbitChart.destroy();
    }
    tahunTerbitChart = new ApexCharts(
        document.querySelector("#tahunTerbitChart"),
        options
    );
    tahunTerbitChart.render();
}
// --- Fungsi untuk Chart Statistik Kunjungan Tempat (Baru: Pie Chart) ---
function initPlaceChart(labels, data) {
    const options = {
        series: data,
        chart: {
            type: "pie",
            height: 350,
        },
        labels: labels,
        colors: colorsPalette,
        legend: {
            position: "bottom",
        },
        tooltip: {
            y: {
                formatter: function (val) {
                    return val.toLocaleString() + " kunjungan";
                },
            },
        },
    };
    if (placeChart) {
        placeChart.destroy();
    }
    placeChart = new ApexCharts(document.querySelector("#placeChart"), options);
    placeChart.render();
}
// Fungsi untuk mengganti rentang waktu chart Tempat
function changePlaceTimeRange(range, event) {
    currentPlaceRange = range;

    const parentCard = event.target.closest(".chart-card");
    parentCard.querySelectorAll(".chart-tabs .tab-item").forEach((tab) => {
        tab.classList.remove("active");
    });
    event.target.classList.add("active");

    let labels, data;

    switch (range) {
        case "day":
            labels = window.todayPlaces.labels;
            data = window.todayPlaces.values;
            break;
        case "month":
            labels = window.monthlyPlaces.labels;
            data = window.monthlyPlaces.values;
            break;
        case "year":
            labels = window.yearlyPlaces.labels;
            data = window.yearlyPlaces.values;
            break;
    }
    initPlaceChart(labels, data);
}
// --- Fungsi untuk Chart Statistik Kunjungan Umum (tetap Line & Column Chart) ---
function initVisitorChart(data, categories) {
    const series = [];
    for (const [placeName, placeData] of Object.entries(data.places)) {
        series.push({
            name: placeName,
            type: "column",
            data: placeData,
            color:
                placeName === "Perpustakaan"
                    ? colorsPalette[0]
                    : colorsPalette[1],
        });
    }
    series.push({
        name: "Total Kunjungan",
        type: "line",
        data: data.total,
        color: colorsPalette[3],
        stroke: { width: 2, curve: "smooth" },
        marker: { size: 20 },
    });

    const options = {
        series: series,
        chart: { height: "350px", type: "line", stacked: false },
        stroke: { width: [0, 0, 2], curve: "smooth" },
        plotOptions: { bar: { columnWidth: "50%", borderRadius: 4 } },
        dataLabels: { enabled: true, enabledOnSeries: [2] },
        xaxis: {
            type: "category",
            labels: {
                style: {
                    colors: "var(--netus-gray-600)",
                    fontSize: "12px",
                },
            },
            axisBorder: {
                show: false,
            },
            axisTicks: {
                show: false,
            },
        },
        yaxis: {
            labels: {
                style: {
                    colors: "var(--netus-gray-600)",
                    fontSize: "12px",
                },
                formatter: function (val) {
                    return val.toLocaleString();
                },
            },
        },
        grid: {
            borderColor: "rgba(var(--netus-dark-rgb), 0.5)",
            strokeDashArray: 2,
            padding: {
                top: 20,
                right: 0,
                bottom: 0,
                left: 0,
            },
        },
        legend: { position: "top", horizontalAlign: "center" },
    };

    if (visitorChart) {
        visitorChart.destroy();
    }

    visitorChart = new ApexCharts(
        document.querySelector("#visitorChart"),
        options
    );
    visitorChart.render();
}

function changeVisitorTimeRange(range, event) {
    currentVisitorRange = range;

    // Update active tab
    document
        .querySelectorAll(".chart-card .chart-tabs .tab-item")
        .forEach((tab) => {
            tab.classList.remove("active");
        });
    event.target.classList.add("active");

    let data, categories, chartType;

    switch (range) {
        case "day":
            data = window.hourlyVisits;
            categories = window.hourlyLabels;
            chartType = "bar";
            break;
        case "month":
            data = window.monthlyVisits;
            categories = window.monthlyLabels;
            chartType = "bar";
            break;
        case "year":
            data = window.yearlyVisits;
            categories = window.yearlyLabels;
            chartType = "bar";
            break;
        case "5years":
            data = window.fiveYearVisits;
            categories = window.fiveYearLabels;
            chartType = "line";
            break;
        default:
            data = window.hourlyVisits;
            categories = window.hourlyLabels;
            chartType = "bar";
            break;
    }

    initVisitorChart(data, categories, chartType);
}

// --- Fungsi untuk Chart Sebaran Pengunjung Berdasarkan Prodi (Bar Chart) ---
function initProdiBarChart(elementId, labels, values) {
    // Urutkan data dari yang terbesar
    const combined = labels.map((label, index) => ({
        label,
        value: values[index],
    }));
    combined.sort((a, b) => b.value - a.value);

    const sortedLabels = combined.map((item) => item.label);
    const sortedValues = combined.map((item) => item.value);

    const options = {
        series: [{ data: sortedValues }],
        chart: { type: "bar", height: 350, toolbar: { show: false } },
        colors: colorsPalette,
        plotOptions: {
            bar: {
                horizontal: true,
                barHeight: "80%",
                borderRadius: 4,
                distributed: true,
            },
        },
        dataLabels: {
            enabled: true,
            formatter: function (val, opts) {
                if (val === sortedValues[0] && val > 0) {
                    return `🥇 ${val}`;
                }
                return val;
            },
        },
        xaxis: {
            categories: sortedLabels,
            title: {
                text: "Pengunjung",
            },
            labels: {
                style: {
                    colors: "var(--netus-gray-700)",
                    fontSize: "12px",
                },
            },
            axisBorder: {
                show: false,
            },
            axisTicks: {
                show: false,
            },
        },
        yaxis: {
            labels: {
                style: {
                    colors: "var(--netus-gray-700)",
                    fontSize: "12px",
                },
            },
            axisBorder: {
                show: false,
            },
            axisTicks: {
                show: false,
            },
        },

        grid: {
            borderColor: "rgba(var(--netus-dark-rgb), 0.5)",
            strokeDashArray: 2,
            padding: {
                top: 20,
                right: 0,
                bottom: 0,
                left: 0,
            },
        },

        tooltip: { y: { formatter: (val) => `${val} kunjungan` } },
        legend: { show: false },
    };

    let chart = new ApexCharts(
        document.querySelector(`#${elementId}`),
        options
    );
    chart.render();
    return chart;
}

// Fungsi untuk mengganti rentang waktu chart prodi
function changeProdiTimeRange(place, range, event) {
    const parent = event.target.closest(".chart-card");
    parent
        .querySelectorAll(".tab-item")
        .forEach((tab) => tab.classList.remove("active"));
    event.target.classList.add("active");

    let data;
    if (place === "perpustakaan") {
        if (range === "day") data = window.prodiPerpusToday;
        else if (range === "month") data = window.prodiPerpusMonthly;
        else if (range === "year") data = window.prodiPerpusYearly;
        else if (range === "5years") data = window.prodiPerpusFiveYear;
    } else if (place === "coworking") {
        if (range === "day") data = window.prodiCoWorkingToday;
        else if (range === "month") data = window.prodiCoWorkingMonthly;
        else if (range === "year") data = window.prodiCoWorkingYearly;
        else if (range === "5years") data = window.prodiCoWorkingFiveYear;
    }

    const chartId =
        place === "perpustakaan" ? "prodiPerpusChart" : "prodiCoWorkingChart";

    // Hancurkan chart lama jika ada sebelum membuat yang baru
    if (place === "perpustakaan" && prodiPerpusChart)
        prodiPerpusChart.destroy();
    if (place === "coworking" && prodiCoWorkingChart)
        prodiCoWorkingChart.destroy();

    const newChart = initProdiBarChart(chartId, data.labels, data.values);

    if (place === "perpustakaan") {
        prodiPerpusChart = newChart;
    } else if (place === "coworking") {
        prodiCoWorkingChart = newChart;
    }
}

// --- Inisialisasi Semua Chart saat Livewire dimuat ---
document.addEventListener("livewire:load", function () {
    // Inisialisasi Chart Distribusi Buku
    if (document.querySelector("#tahunTerbitChart")) {
        initTahunTerbitChart({
            series: [
                window.baruCount,
                window.cukupBaruCount,
                window.lamaCount,
                window.klasikCount,
                window.unknownCount,
            ],
            labels: window.tahunTerbitlabels,
            total: window.totalBooks,
        });
    }

    // Inisialisasi Chart Statistik Kunjungan Umum
    if (document.querySelector("#visitorChart")) {
        document
            .querySelectorAll(
                ".chart-card:first-child .chart-tabs .tab-item"
            )[0]
            .classList.add("active");
        initVisitorChart(window.hourlyVisits, window.hourlyLabels);
    }

    // Inisialisasi Chart Statistik Kunjungan Tempat (Pie Chart)
    if (document.querySelector("#placeChart")) {
        document
            .querySelectorAll(".chart-card:last-child .chart-tabs .tab-item")[0]
            .classList.add("active");
        initPlaceChart(window.todayPlaces.labels, window.todayPlaces.values);
    }

    // Inisialisasi Prodi Chart Perpustakaan
    if (document.querySelector("#prodiPerpusChart")) {
        prodiPerpusChart = initProdiBarChart(
            "prodiPerpusChart",
            window.prodiPerpusToday.labels,
            window.prodiPerpusToday.values
        );
    }

    // Inisialisasi Prodi Chart Co-Working
    if (document.querySelector("#prodiCoWorkingChart")) {
        prodiCoWorkingChart = initProdiBarChart(
            "prodiCoWorkingChart",
            window.prodiCoWorkingToday.labels,
            window.prodiCoWorkingToday.values
        );
    }
});
