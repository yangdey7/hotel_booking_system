import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getApiBaseUrl } from '../../config/api';

const ServiceForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    // Corresponds to HotelService.java fields
    name: '', // Renamed from serviceName
    price: '', // Renamed from servicePrice
    description: '', // Renamed from serviceDescription
    validUntil: '', // Added based on HotelService.java
  });

  const [submissionLoading, setSubmissionLoading] = useState(false);
  const API_BASE_URL = getApiBaseUrl();


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmissionLoading(true);

    try {
        // Construct the payload to match the HotelService model
        const payload = {
            name: formData.name,
            description: formData.description,
            // Convert price to number
            price: parseFloat(formData.price), 
            // validUntil should be in YYYY-MM-DD format (LocalDate in Java)
            validUntil: formData.validUntil, 
            // isAvailable defaults to true in the backend constructor
        };

        // POST request to create the service
        const response = await fetch(`${API_BASE_URL}/staff/services`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                // NOTE: 'Authorization' header required here for real security
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            // Attempt to read error message from backend
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to list service.');
        }

        const createdService = await response.json();
        console.log('Service Created:', createdService);
        
        alert(`Service "${createdService.name}" listed successfully!`);
        
        // Navigate back to the service list page
        navigate('/staff/service'); 
        
    } catch (error) {
        console.error('Submission Error:', error);
        alert('Failed to list service: ' + error.message);
    } finally {
        setSubmissionLoading(false);
    }
  };

  return (
    <div className="container-fluid py-4">
      
      {/* Header Section */}
      <div className="staff-page-header mb-4">
        <h4 className="staff-page-title mb-2">List a new service</h4>
        <p className="staff-page-subtitle mb-0">The following fields add a service for hotel visitors.</p>
      </div>

      {/* Form Card */}
      <div className="staff-surface mb-4">
        <div className="p-4">
          <form onSubmit={handleSubmit}>
            <div className="row g-4"> 
              
              {/* Service Name (matches 'name' field in state) */}
              <div className="col-md-6">
                <label htmlFor="name" className="form-label">Service Name</label>
                <input 
                  type="text" 
                  className="form-control rounded-3" 
                  id="name" 
                  name="name"
                  placeholder="Enter service name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Service Price (matches 'price' field in state) */}
              <div className="col-md-6">
                <label htmlFor="price" className="form-label">Service Price</label>
                <input 
                  type="number" 
                  className="form-control rounded-3" 
                  id="price" 
                  name="price"
                  placeholder="Enter service price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Valid Until (matches 'validUntil' field in state, uses date input) */}
              <div className="col-md-6">
                <label htmlFor="validUntil" className="form-label">Valid Until</label>
                <input 
                  type="date" 
                  className="form-control rounded-3" 
                  id="validUntil" 
                  name="validUntil"
                  value={formData.validUntil}
                  onChange={handleInputChange}
                  required
                />
                <small className="text-muted">Required for time-sensitive services.</small>
              </div>

              {/* Service Description (matches 'description' field in state, Full width) */}
              <div className="col-12">
                <label htmlFor="description" className="form-label">Service Description</label>
                <textarea
                  className="form-control rounded-3" 
                  id="description" 
                  name="description"
                  rows="4"
                  placeholder="Enter service description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>

            </div>

            {/* List service button */}
            <div className="mt-4">
              <button 
                type="submit" 
                className="staff-primary-btn btn px-4 py-2"
                disabled={submissionLoading}
              >
                {submissionLoading ? 'Listing...' : 'List service'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ServiceForm;
