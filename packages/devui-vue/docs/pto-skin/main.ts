import { createApp } from 'vue';
import Locale from '../../devui/locale';
import Button from '../../devui/button';
import Checkbox from '../../devui/checkbox';
import Input from '../../devui/input';
import Modal from '../../devui/modal';
import Select from '../../devui/select';
import Table from '../../devui/table';
import Tabs from '../../devui/tabs';
import '@devui-design/icons/icomoon/devui-icon.css';
import '../../devui/style/index.scss';
import PtoSkinGallery from './PtoSkinGallery.vue';

createApp(PtoSkinGallery)
  .use(Locale)
  .use(Button)
  .use(Checkbox)
  .use(Input)
  .use(Modal)
  .use(Select)
  .use(Table)
  .use(Tabs)
  .mount('#app');
