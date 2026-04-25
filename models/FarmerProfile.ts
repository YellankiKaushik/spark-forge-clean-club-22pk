import { initDB, createModel } from 'lyzr-architect';
let _model: any = null;
export default async function getFarmerProfileModel() {
  if (!_model) {
    await initDB();
    _model = createModel('FarmerProfile', {
      user_id: { type: String },
      name: { type: String },
      location_district: { type: String },
      location_state: { type: String },
      location_village: { type: String },
      land_size_acres: { type: Number },
      soil_type: { type: String },
      current_crop: { type: String },
      crop_stage: { type: String },
      sowing_date: { type: String },
      irrigation_type: { type: String },
      bank_account_status: { type: String },
      insurance_policy: { type: String },
      loan_status: { type: String },
      budget_inputs: { type: Number },
      preferred_language: { type: String, default: 'English' },
      phone: { type: String },
    });
  }
  return _model;
}
