import { initDB, createModel } from 'lyzr-architect';
let _model: any = null;
export default async function getFertilizerTrackerModel() {
  if (!_model) {
    await initDB();
    _model = createModel('FertilizerTracker', {
      user_id: { type: String, required: true },
      season: { type: String },
      crop: { type: String },
      applications: { type: Array },
      total_applied_vs_recommended: { type: String },
    });
  }
  return _model;
}
