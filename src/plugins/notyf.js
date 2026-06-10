import { Notyf } from 'notyf';
import 'notyf/notyf.min.css'; 

const notyf = new Notyf({
  duration: 4000,
  position: { x: 'right', y: 'bottom' },
  dismissible: true,
  types: [
    {
      type: 'success',

      icon: {
        className: 'bi bi-check-circle-fill',
        tagName: 'i',
        color: 'white'
      }
    },
    {
      type: 'error',
 
      icon: {
        className: 'bi bi-x-circle-fill',
        tagName: 'i',
        color: 'white'
      }
    }
  ]
});

export default notyf;