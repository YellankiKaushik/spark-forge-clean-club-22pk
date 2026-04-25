import { initDB, createModel } from 'lyzr-architect';
let _model: any = null;
export default async function getSchemeEnrollmentModel() {
  if (!_model) {
    await initDB();
    _model = createModel('SchemeEnrollment', {
      user_id: { type: String, required: true },
      scheme_name: { type: String },
      status: { type: String, enum: ['enrolled', 'pending', 'eligible'] },
      applied_date: { type: String },
      benefit_amount: { type: String },
    });
  }
  return _model;
}
