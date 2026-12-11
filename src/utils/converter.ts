import type { Units } from '../types';

function convertTemperature(temperature: number, units: Units) {
  return units === 'metric' ? temperature : ((temperature - 32) * 5) / 9;
}

export default convertTemperature;
