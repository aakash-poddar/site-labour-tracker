import { useEffect, useState } from "react";
import "./Form.css";

const PROJECT_ENGINEERS = [
  "Aakash Chouhan/आकाश चौहान",
  "Bhimrao Wagh/भीमराव वाग",
  "Harsh Barman/हर्ष बर्मन",
  "Janmjay Sinotiya/जन्मजय सिनोटिया",
  "Karan Singh/करन सिंह",
  "Lalita Shirohiya/ललिता शिरोहिया",
  "Makhan Rajak/माखन रजक",
  "Mohit Verma/मोहित वर्मा",
  "Rahul Chouhan/राहुल चौहान",
  "Ravi Rajak/रवि रजक",
  "Ravindra Kumar/रविन्द्र कुमार",
  "Sandeep Prajapati/संदीप प्रजापति",
  "Shubham Singh/शुभम सिंह",
  "Sourabh Shrivastva/सौरभ श्रीवास्तव",
  "Vaibhav Yadav/वैभव यादव",
  "Vijay Patil/विजय पाटिल",
  "Vinod Gayakwad/विनोद गायakwad",
  "Vivek Raikhere/विवेक रायखेरे"
];

const PROJECTS = [
  "Agrawal Ji Site/अग्रवाल जी साइट",
  "Ahuja Ji Site/आहूजा जी साइट",
  "Chandanpura Site/चंदनपुरा साइट",
  "Choudhary Ji Site/चौधरी जी साइट",
  "Dimensions Office/डाइमेंशन कार्यालय",
  "Dr. Manish Jain Site/डॉ. मनीष जैन साइट",
  "Dr. Shrikant Jain Site/डॉ. श्रीकांत जैन साइट",
  "Dubey Ji Site/दुबे जी साइट",
  "Gupta Ji Block C (Falcon)",
  "Gupta Ji Block B (Surya Billtech)",
  "Gupta Ji Block D (R.S Construction)",
  "Rajeev Abbot Ji Site/राजीव एबोट साइट",
  "Rajesh Gupta Ji Site/राजेश गुप्ता साइट",
  "Rana Ji Site/राणा जी साइट",
  "Rcc Office/आरसीसी कार्यालय",
  "RNTU/आरएनटीयू",
  "Scope College/स्कोप कॉलेज",
  "The Address A66/द एड्रेस",
  "VRN Inc Office/वीआरएन कार्यालय",
  "Wallia Ji App/वालिया जी अपा",
  "Wallia Ji Commercial/वालिया जी कमर्शियल",
  "Wallia Ji House/वालिया जी हाउस",
  "Signature Heritage/सिग्नेचर हेरिटेज"
];



const WORK_TYPES = ["RCC", "Plumbing", "Electrical", "Finishing", "Other"];
const LABOUR_CATEGORIES = ["Mason", "Helper", "Electrician", "Plumber", "Carpenter"];

export default function LabourForm({ onSubmit, editData, onCancel }) {

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [form, setForm] = useState({
    projectName: "",
    projectEngineer: "",
    workType: "",
    labourCategory: "",
    numberOfLabour: "",
    dateRequired: "",
    headContractor: "",
    contractorName: "",
    workDescription: "",
    remark: ""
  });

  // EDIT MODE → form auto fill
  useEffect(() => {
    if (editData) setForm(editData);
  }, [editData]);

  const change = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
  e.preventDefault();

  setIsSubmitting(true);   // button disable

  await onSubmit({
  Project_Name_1: form.projectName,
  Project_Engineer_1: form.projectEngineer,
  Work_Type_1: form.workType,
  Labour_Category_1: form.labourCategory,
  Number_Of_Labour_1: Number(form.numberOfLabour),
  Date_Of_Required_1: form.dateRequired,
  "Head Of Contracter/Company_1": form.headContractor,
  Name_Of_Contractor_1: form.contractorName,
  Work_Description_1: form.workDescription,
  Remark_1: form.remark
});


  // form reset
  setForm({
    projectName: "",
    projectEngineer: "",
    workType: "",
    labourCategory: "",
    numberOfLabour: "",
    dateRequired: "",
    headContractor: "",
    contractorName: "",
    workDescription: "",
    remark: ""
  });

  setIsSubmitting(false);  // button enable again
};


  return (
    
    <form className="form-card" onSubmit={submit}>
      <h2>Labour Requirement Form</h2>

      <div className="grid">
        <div className="field">
          <label>Project Name *</label>
          <select name="projectName" value={form.projectName} onChange={change} required>
            <option value="">Select</option>
            {PROJECTS.map(p => <option key={p}>{p}</option>)}
          </select>
        </div>

        <div className="field">
          <label>Project Engineer *</label>
          <select name="projectEngineer" value={form.projectEngineer} onChange={change} required>
            <option value="">Select</option>
            {PROJECT_ENGINEERS.map(e => <option key={e}>{e}</option>)}
          </select>
        </div>

        <div className="field">
          <label>Work Type *</label>
          <select name="workType" value={form.workType} onChange={change} required>
            <option value="">Select</option>
            {WORK_TYPES.map(w => <option key={w}>{w}</option>)}
          </select>
        </div>

        <div className="field">
          <label>Labour Category *</label>
          <select name="labourCategory" value={form.labourCategory} onChange={change} required>
            <option value="">Select</option>
            {LABOUR_CATEGORIES.map(l => <option key={l}>{l}</option>)}
          </select>
        </div>

        <div className="field">
          <label>No. of Labour *</label>
          <input
            type="number"
            name="numberOfLabour"
            min="1"
            value={form.numberOfLabour}
            onChange={change}
            required
          />
        </div>

        <div className="field">
          <label>Date Required *</label>
          <input
            type="date"
            name="dateRequired"
            value={form.dateRequired}
            onChange={change}
            required
          />
        </div>

        <div className="field">
          <label>Head Contractor / Company *</label>
          <select name="headContractor" value={form.headContractor} onChange={change} required>
            <option value="">Select</option>
            <option>Contractor</option>
            <option>Company</option>
          </select>
        </div>

        <div className="field">
          <label>Contractor Name *</label>
          <input
            name="contractorName"
            value={form.contractorName}
            onChange={change}
            required
          />
        </div>

        <div className="field full">
          <label>Work Description *</label>
          <textarea
            name="workDescription"
            value={form.workDescription}
            onChange={change}
            required
          />
        </div>

        <div className="field full">
          <label>Remark</label>
          <textarea
            name="remark"
            value={form.remark}
            onChange={change}
          />
        </div>
      </div>

      <div className="actions">
        <button type="submit" className="submit" disabled={isSubmitting}>
           {isSubmitting ? "Submitting..." : editData ? "Update" : "Submit"}
        </button>

        {editData && (
          <button type="button" className="cancel" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
    
  );
}
