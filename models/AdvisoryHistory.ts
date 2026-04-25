import { initDB, createModel } from 'lyzr-architect';
let _model: any = null;
export default async function getAdvisoryHistoryModel() {
  if (!_model) {
    await initDB();
    _model = createModel('AdvisoryHistory', {
      user_id: { type: String, required: true },
      generated_at: { type: Date, default: Date.now },
      crop: { type: String },
      location: { type: String },
      weather_advisory: { type: String },
      pest_advisory: { type: String },
      protection_plan: { type: String },
      market_intel: { type: String },
      schemes_eligible: { type: String },
      insurance_status: { type: String },
      loan_options: { type: String },
      waste_value: { type: String },
      total_income_projection: { type: String },
      farmer_summary: { type: String },
    });
  }
  return _model;
}
