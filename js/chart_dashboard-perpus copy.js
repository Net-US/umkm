function initProdiBarChart(elementId, labels, values) {
    // Urutkan data dari yang terbesar
    const combined = labels.map((label, index) => ({
        label,
        value: values[index],
    }));
    combined.sort((a, b) => b.value - a.value);

    const sortedLabels = combined.map((item) => item.label);
    const sortedValues = combined.map((item) => item.value);

    // Warna acak untuk setiap prodi (Anda bisa ganti dengan palet tetap)
    const colors = sortedLabels.map(
        () => "#" + Math.floor(Math.random() * 16777215).toString(16)
    );

    const options = {
        series: [
            {
                data: sortedValues,
            },
        ],
        chart: {
            type: "bar",
            height: 350,
            toolbar: {
                show: false,
            },
        },
        colors: colors,
        plotOptions: {
            bar: {
                horizontal: true,
                barHeight: "80%",
                borderRadius: 4,
                distributed: true, // Penting untuk warna berbeda
            },
        },
        dataLabels: {
            enabled: true,
            formatter: function (val, opts) {
                // Tambahkan ikon mahkota jika ini prodi dengan nilai tertinggi
                if (val === sortedValues[0] && val > 0) {
                    return `👑 ${val}`;
                }
                return val;
            },
        },
        xaxis: {
            categories: sortedLabels,
        },
        tooltip: {
            y: {
                formatter: function (val) {
                    return val + " kunjungan";
                },
            },
        },
        legend: {
            show: false,
        },
    };

    const chart = new ApexCharts(
        document.querySelector(`#${elementId}`),
        options
    );
    chart.render();
}

// Fungsi untuk mengganti rentang waktu Prodi Chart
function changeProdiTimeRange(place, range, event) {
    // Reset active tabs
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

    initProdiBarChart(
        place === "perpustakaan" ? "prodiPerpusChart" : "prodiCoWorkingChart",
        data.labels,
        data.values
    );
}

// Inisialisasi chart saat Livewire dimuat
document.addEventListener("livewire:load", function () {
    // Inisialisasi Perpustakaan Chart
    const prodiPerpusChartEl = document.querySelector("#prodiPerpusChart");
    if (prodiPerpusChartEl) {
        initProdiBarChart(
            "prodiPerpusChart",
            window.prodiPerpusToday.labels,
            window.prodiPerpusToday.values
        );
    }

    // Inisialisasi Co-Working Chart
    const prodiCoWorkingChartEl = document.querySelector(
        "#prodiCoWorkingChart"
    );
    if (prodiCoWorkingChartEl) {
        initProdiBarChart(
            "prodiCoWorkingChart",
            window.prodiCoWorkingToday.labels,
            window.prodiCoWorkingToday.values
        );
    }
});


// Tambahkan fungsi untuk mengganti rentang waktu Prodi Chart
function changeProdiTimeRange(range, event) {
    document
        .querySelectorAll(".chart-tabs .tab-item")
        .forEach((tab) => tab.classList.remove("active"));
    event.target.classList.add("active");

    let data;
    switch (range) {
        case "day":
            data = window.prodiToday;
            break;
        case "month":
            data = window.prodiMonthly;
            break;
        case "year":
            data = window.prodiYearly;
            break;
        case "5years":
            data = window.prodiFiveYear;
            break;
    }
    initProdiChart(data.labels, data.values);
}

// Tahun Terbit Chart
function initTahunTerbitChart(data) {
    return new ApexCharts(document.querySelector("#tahunTerbitChart"), {
        series: data.series,
        chart: {
            type: "pie",
            height: 400,
        },
        labels: data.labels,
        colors: ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#6B7280"],

        dataLabels: {
            enabled: true,
            formatter: function (val, opts) {
                let count = opts.w.globals.series[opts.seriesIndex]; // jumlah buku
                let percent = val.toFixed(1); // persentase
                return `${count} buku`;
            },
        },

        legend: {
            position: "bottom",
        },

        responsive: [
            {
                breakpoint: 100,
                options: {
                    chart: {
                        width: 100,
                    },
                    legend: {
                        position: "bottom",
                    },
                },
            },
        ],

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
    });
}

let placeChart;
let currentPlaceRange = "day";

function initPlaceChart(labels, data) {
    const options = {
        series: [
            {
                name: "Kunjungan",
                data: data,
            },
        ],
        chart: {
            type: "bar",
            height: "300px",
            toolbar: {
                show: true,
                tools: {
                    download: '<i class="fas fa-download"></i>',
                    selection: true,
                    zoom: true,
                    zoomin: true,
                    zoomout: true,
                    pan: true,
                    reset: true,
                },
            },
        },
        colors: ["#10B981"],
        plotOptions: {
            bar: {
                borderRadius: 4,
                horizontal: true,
            },
        },
        dataLabels: {
            enabled: false,
        },
        stroke: {
            width: 2,
            curve: "smooth",
        },
        markers: {
            size: 3,
            strokeWidth: 1,
            hover: {
                size: 4,
            },
        },
        xaxis: {
            categories: labels,
            labels: {
                style: {
                    colors: "var(--netus-gray-600)",
                    fontSize: "9px",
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
            },
        },
        tooltip: {
            y: {
                formatter: function (val) {
                    return val.toLocaleString() + " kunjungan";
                },
            },
        },
        grid: {
            borderColor: "rgba(var(--netus-dark-rgb), 0.2)",
            strokeDashArray: 3,
            padding: {
                top: 20,
                right: 10,
                bottom: 0,
                left: 10,
            },
        },
    };

    if (placeChart) {
        placeChart.updateOptions(options);
    } else {
        placeChart = new ApexCharts(
            document.querySelector("#placeChart"),
            options
        );
        placeChart.render();
    }
}

let visitorChart;
let currentVisitorRange = "day";

function initVisitorChart(data, categories, range) {
    // Prepare series data based on time range
    let series = [];

    // Add bars for each place
    for (const [placeName, placeData] of Object.entries(data.places)) {
        series.push({
            name: placeName,
            type: "bar",
            data: placeData,
            color: placeName === "Perpustakaan" ? "#3B82F6" : "#10B981",
        });
    }

    // Add line for total
    series.push({
        name: "Total Kunjungan",
        type: "line",
        data: data.total,
        color: "#EF4444",
        stroke: {
            width: 2,
            curve: "smooth",
        },
        marker: {
            size: 6,
        },
    });

    const options = {
        series: series,
        chart: {
            height: "350px",
            type: "line",
            stacked: false,
            toolbar: {
                show: true,
                tools: {
                    download: true,
                    selection: true,
                    zoom: true,
                    zoomin: true,
                    zoomout: true,
                    pan: true,
                    reset: true,
                },
            },
            zoom: {
                enabled: true,
            },
        },
        stroke: {
            width: [0, 0, 2],
            curve: "smooth",
        },
        plotOptions: {
            bar: {
                columnWidth: "50%",
                borderRadius: 4,
            },
        },
        dataLabels: {
            enabled: true,
            formatter: function (val, opts) {
                if (opts.seriesIndex === opts.w.globals.series.length - 1) {
                    return val.toLocaleString();
                }
                return "";
            },
        },
        labels: categories,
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
        tooltip: {
            y: {
                formatter: function (val) {
                    return val.toLocaleString() + " kunjungan";
                },
            },
        },
        grid: {
            borderColor: "rgba(var(--netus-dark-rgb), 0.2)",
            strokeDashArray: 3,
            padding: {
                top: 20,
                right: 10,
                bottom: 0,
                left: 10,
            },
        },
        legend: {
            position: "top",
            horizontalAlign: "center",
        },
    };

    if (visitorChart) {
        visitorChart.updateOptions(options);
    } else {
        visitorChart = new ApexCharts(
            document.querySelector("#visitorChart"),
            options
        );
        visitorChart.render();
    }
}

// Change visitor time range
function changeVisitorTimeRange(range, event) {
    currentVisitorRange = range;

    document
        .querySelectorAll(".chart-card:first-child .chart-tabs .tab-item")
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

// Change place time range
function changePlaceTimeRange(range, event) {
    currentPlaceRange = range;

    // Update active tab
    document
        .querySelectorAll(".chart-card:last-child .chart-tabs .tab-item")
        .forEach((tab) => {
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

// Export functions
function exportRakChart() {
    console.log("Exporting rak distribution data...");
}

function exportVisitorChart() {
    console.log("Exporting visitor data...");
}

function exportPlaceChart() {
    console.log("Exporting place data...");
}

// Initialize all charts when Livewire is loaded
document.addEventListener("livewire:load", function () {
    // Initialize rak chart if element exists
    if (document.querySelector("#rakChart")) {
        const rakChart = initRakChart(
            window.rakDistribution,
            window.totalBookItems
        );
        rakChart.render();
    }

    if (document.querySelector("#prodiChart")) {
        initProdiChart(window.prodiToday.labels, window.prodiToday.values);
    }

    // Initialize tahun terbit chart if element exists
    if (document.querySelector("#tahunTerbitChart")) {
        const tahunTerbitChart = initTahunTerbitChart({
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
        tahunTerbitChart.render();
    }

    // Initialize visitor and place charts if elements exist
    if (
        document.querySelector("#visitorChart") &&
        document.querySelector("#placeChart")
    ) {
        // Set first tabs as active
        document
            .querySelectorAll(".chart-card .chart-tabs .tab-item:nth-child(1)")
            .forEach((tab) => {
                tab.classList.add("active");
            });

        // Initialize visitor chart with daily data
        initVisitorChart(
            {
                total: window.hourlyVisits.total,
                places: window.hourlyVisits.places,
            },
            window.hourlyLabels,
            "day"
        );

        // Initialize place chart with today's data
        initPlaceChart(window.todayPlaces.labels, window.todayPlaces.values);
    }

    // Your existing modal events...
    window.livewire.on("showVisitorModal", () => {
        $("#visitorModal").modal("show");
    });

    window.livewire.on("hideVisitorModal", () => {
        $("#visitorModal").modal("hide");
    });

    window.livewire.on("showScanModal", () => {
        $("#scanModal").modal("show");
    });

    window.livewire.on("hideScanModal", () => {
        $("#scanModal").modal("hide");
    });
});

// Visitor Chart
// let visitorChart;
// let currentVisitorRange = "day";

// function initVisitorChart(data, categories, range, chartType) {
//     const options = {
//         series: [
//             {
//                 name: "Kunjungan",
//                 data: data,
//             },
//         ],
//         chart: {
//             type: chartType || "line",
//             height: "300px",
//             toolbar: {
//                 show: true,
//                 tools: {
//                     download: '<i class="fas fa-download"></i>',
//                     selection: true,
//                     zoom: true,
//                     zoomin: true,
//                     zoomout: true,
//                     pan: true,
//                     reset: true,
//                 },
//             },
//             zoom: {
//                 enabled: true,
//             },
//         },
//         colors: ["#3B82F6"],
//         stroke: {
//             width: 2,
//             curve: "smooth",
//         },
//         dataLabels: {
//             enabled: false,
//         },
//         markers: {
//             size: 3,
//             strokeWidth: 1,
//             hover: {
//                 size: 4,
//             },
//         },
//         xaxis: {
//             categories: categories,
//             labels: {
//                 style: {
//                     colors: "var(--netus-gray-600)",
//                     fontSize: "12px",
//                 },
//             },
//             axisBorder: {
//                 show: false,
//             },
//             axisTicks: {
//                 show: false,
//             },
//         },
//         yaxis: {
//             labels: {
//                 style: {
//                     colors: "var(--netus-gray-600)",
//                     fontSize: "12px",
//                 },
//                 formatter: function (val) {
//                     return val.toLocaleString();
//                 },
//             },
//         },
//         tooltip: {
//             y: {
//                 formatter: function (val) {
//                     return val.toLocaleString() + " kunjungan";
//                 },
//             },
//         },
//         grid: {
//             borderColor: "rgba(var(--netus-dark-rgb), 0.2)",
//             strokeDashArray: 3,
//             padding: {
//                 top: 20,
//                 right: 10,
//                 bottom: 0,
//                 left: 10,
//             },
//         },
//     };

//     if (visitorChart) {
//         visitorChart.updateOptions(options);
//     } else {
//         visitorChart = new ApexCharts(
//             document.querySelector("#visitorChart"),
//             options
//         );
//         visitorChart.render();
//     }
// }

// Place Chart
