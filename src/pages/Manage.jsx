import { useState, useEffect } from 'react';
import { isAuthenticated, logout } from "../auth"
import { useNavigate } from "react-router-dom"
import { API } from "../api"
import { Header } from "../components/Header"

const Manage = ({ currentUser }) => {
  const navigate = useNavigate()
  const [filter, setFilter] = useState('');
  const [form, setForm] = useState({ name: '', description: '' });
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [uploading, setUploading] = useState({});
  
  useEffect(() =>{
    if (!isAuthenticated()) {
       navigate("/auth", { replace: true })
    }
    
    //fetch projects
    fetchProjects()

  }, [])
  
  const fetchProjects = () => {
      API.get("/project/")
      .then(resp => {
        console.log(resp.data)
        setProjects(resp.data)
      })
      .catch(saspor => console.error(sapor))
      .finally(setLoading(false))
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setForm({ name: '', description: '' });
    setIsSubmitting(true)
    
    const payload = {
      pro_name: form.name,
      description: form.description
    };
    
    API.post("/project/", payload)
      .then(resp => fetchProjects())
      .catch(sapor => console.error(sapor))
      .finally(() => setIsSubmitting(false))
  };

	const handleFileChange = (id, file) => {
	  if (!file) return;

	  setUploading((prev) => ({ ...prev, [id]: true }));

	  const formData = new FormData();
	  formData.append("file", file);
	  formData.append("is_submited", true);

	  API.put(`/project/${id}/`, formData, {
	    headers: { "Content-Type": "multipart/form-data" }
	  })
	    .then(resp => fetchProjects())
	    .catch((err) => console.error(err))
	    .finally(() =>
	      setUploading((prev) => ({ ...prev, [id]: false }))
	    );
};

  const filteredProjects = filter
    ? projects.filter((p) =>
        p.user.toLowerCase().includes(filter.toLowerCase())
      )
    : projects;
    
  const displayProjects = filteredProjects.filter(
   (p) => p.owner === currentUser || filter
  );

  return (
  <><Header/>
    <div className="max-w-6xl mx-auto px-4 py-8">
   <h1 className="text-4xl font-extrabold text-sky-600 mb-8 text-center tracking-tight">
    Project Management
  </h1>

  {/* Filter */}
  <div className="mb-8 bg-white p-4 rounded-lg shadow-sm border border-sky-100">
    <label className="block text-sm font-medium text-gray-700 mb-1">
      Filter by owner
    </label>
    <input
      type="text"
      placeholder="Enter username..."
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
  className="mt-1 block w-full rounded-md border border-gray-400 focus:border-gray-600 focus:ring-0 px-3 py-2"
    />
  </div>

  {/* Form */}
  <form
    onSubmit={handleSubmit}
    className="bg-white rounded-xl shadow-lg p-6 mb-10 space-y-4 border border-sky-100"
  >
    <h2 className="text-2xl font-semibold text-sky-600">Create a Project</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Project Name
        </label>
<input
  type="text"
  name="name"
  value={form.name}
  onChange={handleChange}
  required
  className="mt-1 block w-full rounded-md border border-gray-400 focus:border-gray-600 focus:ring-0 px-3 py-2"
 />

      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          required
          rows={2}
  className="mt-1 block w-full rounded-md border border-gray-400 focus:border-gray-600 focus:ring-0 px-3 py-2"
        ></textarea>
      </div>
    </div>
    <button
      type="submit"
      disabled={isSubmitting}
      className="bg-sky-500 hover:bg-sky-600 text-white font-semibold px-6 py-2 rounded-md shadow-sm transition-all"
    >
      { isSubmitting ? "Creating..." : "Submit" }
    </button>
  </form>

  {/* Projects */}
  <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
    {displayProjects.map((project) => (
      <div
        key={project.id}
        className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all p-5 flex flex-col justify-between"
      >
        <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-bold text-sky-600">
              {project.pro_name}
            </h3>
            <div className="flex items-center space-x-2">
              <span className="h-8 py-1 px-2 bg-sky-500 text-white text-xs font-normal flex items-center justify-center rounded-full capitalize">
                {project.user}
              </span>
            </div>
          </div>
          <p className="text-gray-600 mb-4">{project.description}</p>
        </div>

        {/* Status & File */}
{/* Status & File */}
{!project.is_submited ? (
  <div className="space-y-2">
    <span className="inline-block px-3 py-2 text-sm rounded-md text-xs bg-amber-100 text-amber-800">
      Not Submitted
    </span>
    {uploading[project.id] ? (
      <p className="text-sm text-gray-500 italic">Uploading...</p>
    ) : (
      <input
        type="file"
        accept=".zip"
        onChange={(e) =>
          handleFileChange(project.id, e.target.files[0])
        }
        className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-sky-500 file:text-white hover:file:bg-sky-600"
      />
    )}
  </div>
) : (
  <div className="space-y-2">
    <span className="inline-block px-3 py-2 text-sm rounded-md text-xs bg-emerald-100 text-emerald-800">
      Submitted
    </span>
    <a
      href={project.file}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block bg-sky-500 hover:bg-sky-600 text-white text-xs px-4 py-2 rounded-md ms-3 font-medium transition-all"
    >
      Download
    </a>
  </div>
)}

      </div>
    ))}
  </div>

  {displayProjects.length === 0 && (
    <p className="text-center text-gray-400 mt-8 italic">
      { loading ? "Loading projects..." : "No projects found."}
    </p>
  )}
</div>

 </> )
};

export default Manage;
