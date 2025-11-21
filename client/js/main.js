import { ReviewController } from './controllers/ReviewController.js';

const PRODUCT_DATA = [
  { id: 1000, name: '1000_watch rolex' },
  { id: 1001, name: '1001_headphones sony' },
  { id: 1002, name: '1002_laptop dell' },
  { id: 1003, name: '1003_phone samsung' },
  { id: 1004, name: '1004_tablet ipad' },
  { id: 1005, name: '1005_speaker jbl' },
  { id: 1006, name: '1006_camera canon' },
  { id: 1007, name: '1007_keyboard logitech' },
  { id: 1008, name: '1008_mouse razer' },
  { id: 1009, name: '1009_monitor lg' },
  { id: 1010, name: '1010_earbuds airpods' },
  { id: 1011, name: '1011_smartwatch apple' },
  { id: 1012, name: '1012_charger anker' },
  { id: 1013, name: '1013_cable usb' },
  { id: 1014, name: '1014_powerbank xiaomi' },
  { id: 1015, name: '1015_webcam logitech' },
  { id: 1016, name: '1016_microphone blue' },
  { id: 1017, name: '1017_stand laptop' },
  { id: 1018, name: '1018_dock usb' },
  { id: 1019, name: '1019_router netgear' },
  { id: 1020, name: '1020_hub usb' },
  { id: 1021, name: '1021_light led' },
  { id: 1022, name: '1022_fan cooling' },
  { id: 1023, name: '1023_mat mouse' },
  { id: 1024, name: '1024_holder phone' },
  { id: 1025, name: '1025_case laptop' },
  { id: 1026, name: '1026_sleeve tablet' },
  { id: 1027, name: '1027_bag laptop' },
  { id: 1028, name: '1028_stylus apple' },
  { id: 1029, name: '1029_pen digital' },
  { id: 1030, name: '1030_stand tablet' }
];

window.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded, initializing controller...');
  console.log('PRODUCT_DATA:', PRODUCT_DATA);
  const controller = new ReviewController(PRODUCT_DATA);
  controller.init();
  console.log('Controller initialized');
});
