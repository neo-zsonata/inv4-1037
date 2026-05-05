import React from "react";
import { useNavigate, Link, useParams } from "react-router-dom";
import { getSalesPerson, createSalesPerson, updateSalesPerson } from "../../api/salesPersons.api.js";
import { salespersonFormSchema } from "../../schemas/salesperson.schema.js";

export default function SalesPersonPage({ mode: propMode }) {
  const { code } = useParams();
  const mode = propMode || (code ? "view" : "create");
  const nav = useNavigate();
  
  const [form, setForm] = React.useState({ code: "", name: "", start_work_date: "" });
  const [err, setErr] = React.useState("");
  const [fieldErrors, setFieldErrors] = React.useState({}); // To track specific field errors
  const [submitting, setSubmitting] = React.useState(false);
  const [loading, setLoading] = React.useState(mode !== "create");

  React.useEffect(() => {
    if (mode === "create") return;
    getSalesPerson(code)
      .then((sp) => {
        if (sp) setForm({ 
          code: sp.code, 
          name: sp.name, 
          start_work_date: sp.start_work_date?.slice(0, 10) || "" 
        });
        else setErr("Sales person not found");
        setLoading(false);
      })
      .catch((e) => { setErr(String(e.message || e)); setLoading(false); });
  }, [code, mode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr(""); 
    setFieldErrors({});
    const validation = salespersonFormSchema.safeParse(form);
    if (!validation.success) {
      const errors = {};
      validation.error.issues.forEach((issue) => {
        errors[issue.path[0]] = issue.message;
      });
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const payload = validation.data;
      if (mode === "create") {
        await createSalesPerson(payload);
      } else {
        await updateSalesPerson(code, { 
          name: payload.name, 
          start_work_date: payload.start_work_date 
        });
      }
      nav("/sales-persons");
    } catch (e) { 
      setErr(String(e.message || e)); 
    } finally { 
      setSubmitting(false); 
    }
  };

  if (loading) return <div className="p-4">Loading...</div>;

  return (
    <div>
      <div className="page-header">
        <h3 className="page-title">{ mode === "create" ? "Create Sales Person" : "Edit Sales Person" }</h3>
        <Link to="/sales-persons" className="btn btn-outline">← Back</Link>
      </div>

      {err && <div className="alert alert-error" style={{ color: 'red', marginBottom: '1rem' }}>{err}</div>}

      <div className="card">
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label">Code <span className="required-marker">*</span></label>
            <input 
              className={`form-control ${fieldErrors.code ? 'is-invalid' : ''}`} 
              name="code" 
              value={form.code}
              onChange={handleChange} 
              disabled={mode !== "create"} 
              placeholder="SP001" 
            />
            {fieldErrors.code && <div className="error-text" style={{ color: 'red', fontSize: '0.8rem' }}>{fieldErrors.code}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Name <span className="required-marker">*</span></label>
            <input 
              className={`form-control ${fieldErrors.name ? 'is-invalid' : ''}`} 
              name="name" 
              value={form.name} 
              onChange={handleChange} 
            />
            {fieldErrors.name && <div className="error-text" style={{ color: 'red', fontSize: '0.8rem' }}>{fieldErrors.name}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Start Date <span className="required-marker">*</span></label>
            <input 
              type="date" 
              className={`form-control ${fieldErrors.start_work_date ? 'is-invalid' : ''}`} 
              name="start_work_date"
              value={form.start_work_date} 
              onChange={handleChange} 
            />
            {fieldErrors.start_work_date && <div className="error-text" style={{ color: 'red', fontSize: '0.8rem' }}>{fieldErrors.start_work_date}</div>}
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? "Saving..." : (mode === "create" ? "Create" : "Update")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}