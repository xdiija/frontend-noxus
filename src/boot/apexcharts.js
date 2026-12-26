import VueApexCharts from 'vue3-apexcharts'

export default async ({ app }) => {
    // 'apexchart' is the tag vue3-apexcharts documents and HomePage.vue uses.
    app.component('apexchart', VueApexCharts) // eslint-disable-line vue/multi-word-component-names
}
