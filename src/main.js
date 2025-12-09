import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

/* import the fontawesome core */
import { library } from '@fortawesome/fontawesome-svg-core'


/* import font awesome icon component */
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

/* import icons and add them to the Library */
import { faBars, faXmark, faDownload, faCode, faChartLine,faPaintBrush, faAnglesLeft, faAnglesRight, faAngleUp} from '@fortawesome/free-solid-svg-icons'

library.add(faBars, faXmark, faDownload, faCode, faChartLine, faPaintBrush, faAnglesLeft, faAnglesRight, faAngleUp)


createApp(App).component('font-awesome-icon', FontAwesomeIcon).mount('#app')
