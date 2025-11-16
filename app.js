let data = [];
let barChart, lineChart, pieChart;

// Load data.json
fetch("data.json")
    .then(res => res.json())
    .then(json => {
        data = json;
        initUI();
        updateCharts();
    });

function initUI() {
    const tahunSelect = document.getElementById("tahunSelect");
    const kotaSelect = document.getElementById("kotaSelect");

    // Ambil daftar tahun unik
    const years = [...new Set(data.map(d => d.tahun))];
    years.sort();

    years.forEach(year => {
        tahunSelect.innerHTML += `<option value="${year}">${year}</option>`;
    });

    // Ambil daftar kabupaten/kota unik
    const cities = [...new Set(data.map(d => d.nama_kabupaten_kota))];

    cities.forEach(city => {
        kotaSelect.innerHTML += `<option value="${city}">${city}</option>`;
    });

    tahunSelect.addEventListener("change", updateCharts);
    kotaSelect.addEventListener("change", updateLineChart);
}

function updateCharts() {
    const year = document.getElementById("tahunSelect").value;

    const filtered = data.filter(d => d.tahun == year);

    const labels = filtered.map(d => d.nama_kabupaten_kota);
    const values = filtered.map(d => d.jumlah_penduduk);

    // Bar Chart
    createBarChart(labels, values);

    // Pie Chart
    createPieChart(labels, values);

    // Line Chart pertama kali
    updateLineChart();
}

function updateLineChart() {
    const city = document.getElementById("kotaSelect").value;

    const cityData = data.filter(d => d.nama_kabupaten_kota === city);

    const labels = cityData.map(d => d.tahun);
    const values = cityData.map(d => d.jumlah_penduduk);

    createLineChart(labels, values);
}

function createBarChart(labels, values) {
    if (barChart) barChart.destroy();

    const ctx = document.getElementById("barChart");

    barChart = new Chart(ctx, {
        type: "bar",
        data: {
            labels,
            datasets: [{
                label: "Jumlah Penduduk (Ribu Orang)",
                data: values,
                backgroundColor: "#4e73df"
            }]
        },
        options: {
            responsive: true,
            scales: { y: { beginAtZero: true } }
        }
    });
}

function createLineChart(labels, values) {
    if (lineChart) lineChart.destroy();

    const ctx = document.getElementById("lineChart");

    lineChart = new Chart(ctx, {
        type: "line",
        data: {
            labels,
            datasets: [{
                label: "Tren Penduduk",
                data: values,
                borderColor: "#e74a3b",
                tension: 0.3
            }]
        },
        options: { responsive: true }
    });
}

function createPieChart(labels, values) {
    if (pieChart) pieChart.destroy();

    const ctx = document.getElementById("pieChart");

    pieChart = new Chart(ctx, {
        type: "pie",
        data: {
            labels,
            datasets: [{
                data: values
            }]
        },
        options: { responsive: true }
    });
}
