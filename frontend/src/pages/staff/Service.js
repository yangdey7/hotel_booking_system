import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getApiBaseUrl } from '../../config/api';

// --- CSS AS JAVASCRIPT STRING (ENSURING STRIPING WORKS ACROSS ALL TABLES) ---
const INJECTED_SERVICE_CSS = `
  /* HIGH SPECIFICITY FIX FOR STRIPING */
  
  .services-table tbody tr {
    /* Set all rows to transparent background first */
    background-color: transparent !important;
  }
  
  /* Select every EVEN row (2nd, 4th, 6th, etc.) and apply the desired light gray color */
  .services-table tbody tr:nth-child(even) {
    background-color: #F8F8FD !important; 
  }

  /* Ensure text remains bold for Service Name (1st) and Service Price (3rd) columns */
  .services-table td:nth-child(1), 
  .services-table td:nth-child(3) {
    font-weight: bold;
  }

  /* Match button style closely to the image (sharp corners) */
  .services-table .btn {
    border-radius: 0 !important;
    padding: 0.25rem 0.75rem; /* Adjust padding for visual consistency */
  }
`;

const API_BASE_URL = getApiBaseUrl();

const Service = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Function to fetch services
  const fetchServices = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // NOTE: In a real staff application, an 'Authorization' header would be required here.
      const response = await fetch(`${API_BASE_URL}/staff/services`); 
      
      if (!response.ok) {
        throw new Error("Failed to fetch services. Access Denied or Server Error.");
      }
      
      const data = await response.json();
      setServices(data);

    } catch (err) {
      console.error("Error fetching services:", err);
      setError("Could not load services list.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);


  // Inject the <style> tag into the document's head only once
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const styleSheetId = 'services-table-style';
      if (!document.getElementById(styleSheetId)) {
        const styleSheet = document.createElement("style");
        styleSheet.type = "text/css";
        styleSheet.id = styleSheetId;
        styleSheet.innerText = INJECTED_SERVICE_CSS;
        document.head.appendChild(styleSheet);
      }
    }
  }, []);

  const handleDeleteService = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?")) {
        return;
    }
    try {
        // Sends DELETE request to the backend endpoint
        // DELETE /api/staff/services/{id}
        const response = await fetch(`${API_BASE_URL}/staff/services/${id}`, {
            method: 'DELETE',
            // NOTE: 'Authorization' header required here for real security
        });

        if (response.status === 204) { // 204 No Content is standard for successful deletion
            alert('Service deleted successfully!');
            fetchServices(); // Refetch the list to update the UI
        } else {
            // Check for 404 (Not Found) or other errors
            throw new Error(`Deletion failed with status: ${response.status}`);
        }
    } catch (err) {
        console.error("Error deleting service:", err);
        alert('Failed to delete service. Please try again.');
    }
  };
  
  // Placeholder for List New Service action
  const handleListNewService = () => {
    navigate('/staff/service/add')
  };

  if (loading) {
    return (
        <div className="container-fluid pt-4 text-center">
            <p>Loading services...</p>
        </div>
    );
  }

  if (error) {
    return (
        <div className="container-fluid pt-4">
            <div className="alert alert-danger">{error}</div>
        </div>
    );
  }

  return (
    <div className="container-fluid pt-4">
      
      {/* Header and Action Button */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h4 className="mb-2">Service</h4>
          <p className="text-muted mb-0">Showing {services.length} results</p>
        </div>
        <div>
          <button 
            className="btn btn-primary rounded-0"
            onClick={handleListNewService}
          >
            List new service
          </button>
        </div>
      </div>
      
      <div className="table-responsive">
        {/* Using custom class 'services-table' for CSS striping */}
        <table className="table table-borderless align-middle services-table"> 
          <thead style={{ borderBlock: '1px solid #dee2e6' }}>
            <tr className="text-muted small">
              <th>Service Name</th>
              <th>Description</th>
              <th>Price</th>
              <th>Available</th> 
              <th>Valid Until</th> 
              <th>Action</th>
            </tr>
          </thead>
          
          <tbody>
            {services.length === 0 ? (
                <tr>
                    <td colSpan="6" className="text-center text-muted">No services found.</td>
                </tr>
            ) : (
                services.map((service) => (
                    <tr key={service.id}> 
                      {/* Using 'id', 'name', 'description', 'price', 'isAvailable', 'validUntil' 
                          based on HotelService.java model */}
                      <td>{service.name}</td>
                      <td style={{ maxWidth: '300px', whiteSpace: 'normal' }}>{service.description}</td>
                      <td>Nu. {service.price ? service.price.toFixed(2) : '0.00'}</td> 
                      <td>
                        <span>
                          {service.isAvailable ? 'Yes' : 'No'}
                      </span>
                      </td>
                      <td>{service.validUntil || 'N/A'}</td>
                      
                      {/* Action Column */}
                      <td>
                        <button
                          className="btn btn-primary btn-sm rounded-0"
                          onClick={() => handleDeleteService(service.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Service;
