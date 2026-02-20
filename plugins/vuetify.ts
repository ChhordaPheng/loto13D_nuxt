// import this after install `@mdi/font` package
import '@mdi/font/css/materialdesignicons.css'

import 'vuetify/styles';
import { createVuetify } from 'vuetify';
import { md2 } from 'vuetify/blueprints';
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

export default defineNuxtPlugin((NuxtApp) => {
  const vuetify = createVuetify({
    ssr: true, 
    blueprint: md2,
    components,
    directives,
  })
  NuxtApp.vueApp.use(vuetify)
})
