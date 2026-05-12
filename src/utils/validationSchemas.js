import * as yup from 'yup';

export const predictionValidationSchema = yup.object().shape({
  location: yup.string().required('Location is required'),
  variety: yup.string().required('Cotton variety is required'),
  
  // Weather
  minTemp: yup.number()
    .typeError('Must be a number')
    .min(0, 'Min temp seems too low')
    .max(50, 'Min temp seems too high')
    .required('Required'),
  maxTemp: yup.number()
    .typeError('Must be a number')
    .min(0, 'Max temp seems too low')
    .max(60, 'Max temp seems too high')
    .moreThan(yup.ref('minTemp'), 'Max temp must be > Min temp')
    .required('Required'),
  rainfall: yup.number()
    .typeError('Must be a number')
    .min(0, 'Cannot be negative')
    .required('Required'),
    
  // Soil
  soilTexture: yup.string().required('Required'),
  pawc: yup.number()
    .typeError('Must be a number')
    .min(0, 'Cannot be negative')
    .required('Required'),
  ph: yup.number()
    .typeError('Must be a number')
    .min(0, 'Min 0')
    .max(14, 'Max 14')
    .required('Required'),
  ec: yup.number()
    .typeError('Must be a number')
    .min(0, 'Cannot be negative')
    .required('Required'),
  organicCarbon: yup.number()
    .typeError('Must be a number')
    .min(0, 'Cannot be negative')
    .required('Required'),
  
  // Irrigation
  irrigation: yup.string().required('Required'),
  
  // NDVI array (optional validation, can just be mapped)
  // To keep it simple, we don't strictly require all 8 NDVI values, but we can
});
