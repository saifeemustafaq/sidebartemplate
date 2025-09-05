'use client';

import { useState, useEffect, useCallback } from 'react';
import { PencilIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';

const states = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware',
  'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky',
  'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi',
  'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico',
  'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania',
  'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont',
  'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'
];

const noTaxStates = [
  'Alaska', 'Tennessee', 'Wyoming', 'Florida', 'New Hampshire',
  'South Dakota', 'Texas', 'Washington', 'Nevada'
];

interface TaxpayerData {
  _id?: string;
  personalInfo: {
    firstName: string;
    lastName: string;
    ssn: string;
    dob: string;
    phone: string;
    email: string;
    isDependent: boolean;
  };
  addressInfo: {
    address: string;
    unitNo: string;
    city: string;
    hasForeignAddress: boolean;
    country?: string;
    stateProvince: string;
    zip?: string;
    postalCode?: string;
    residencyState?: string;
  };
}

export default function PrimaryTaxpayerInformationPage() {
  // Edit mode state
  const [isEditMode, setIsEditMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [savedData, setSavedData] = useState<TaxpayerData | null>(null);

  // Personal Information
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [ssn, setSSN] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [isDependent, setIsDependent] = useState(false);
  
  // Address Information
  const [address, setAddress] = useState('');
  const [unitNo, setUnitNo] = useState('');
  const [city, setCity] = useState('');
  const [hasForeignAddress, setHasForeignAddress] = useState(false);
  const [country, setCountry] = useState('');
  const [stateProvince, setStateProvince] = useState('');
  const [zip, setZip] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [residencyState, setResidencyState] = useState('');

  // Form submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const fetchSavedData = useCallback(async () => {
    try {
      const response = await fetch('/api/taxpayer-info');
      const data = await response.json();
      
      // Get the most recent entry
      const mostRecent = Array.isArray(data) && data.length > 0 
        ? data[data.length - 1] 
        : null;

      if (mostRecent) {
        setSavedData(mostRecent);
        if (!isEditMode) {
          populateFormData(mostRecent);
        }
      }
    } catch (error) {
      console.error('Error fetching saved data:', error);
    } finally {
      setIsLoading(false);
    }
  }, [isEditMode]);

  const populateFormData = (data: TaxpayerData) => {
    // Personal Info
    setFirstName(data.personalInfo.firstName);
    setLastName(data.personalInfo.lastName);
    setSSN(data.personalInfo.ssn);
    setDob(data.personalInfo.dob);
    setPhone(data.personalInfo.phone);
    setEmail(data.personalInfo.email);
    setIsDependent(data.personalInfo.isDependent);

    // Address Info
    setAddress(data.addressInfo.address);
    setUnitNo(data.addressInfo.unitNo);
    setCity(data.addressInfo.city);
    setHasForeignAddress(data.addressInfo.hasForeignAddress);
    setCountry(data.addressInfo.country || '');
    setStateProvince(data.addressInfo.stateProvince);
    setZip(data.addressInfo.zip || '');
    setPostalCode(data.addressInfo.postalCode || '');
    setResidencyState(data.addressInfo.residencyState || '');
  };

  const formatSSN = (value: string) => {
    const numbers = value.replace(/[^\d]/g, '');
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 5) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 5)}-${numbers.slice(5, 9)}`;
  };

  const formatPhone = (value: string) => {
    const numbers = value.replace(/[^\d]/g, '');
    if (numbers.length <= 3) return `(${numbers}`;
    if (numbers.length <= 6) return `(${numbers.slice(0, 3)}) ${numbers.slice(3)}`;
    return `(${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
  };

  const formatZip = (value: string) => {
    const numbers = value.replace(/[^\d]/g, '');
    if (numbers.length <= 5) return numbers;
    return `${numbers.slice(0, 5)}-${numbers.slice(5, 9)}`;
  };

  // Fetch saved data on page load
  useEffect(() => {
    fetchSavedData();
  }, [fetchSavedData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');
    setSubmitSuccess(false);

    const formData = {
      personalInfo: {
        firstName,
        lastName,
        ssn,
        dob,
        phone,
        email,
        isDependent
      },
      addressInfo: {
        address,
        unitNo,
        city,
        hasForeignAddress,
        ...(hasForeignAddress 
          ? { country, stateProvince, postalCode }
          : { stateProvince, zip, residencyState }
        )
      }
    };

    try {
      const method = savedData?._id ? 'PUT' : 'POST';
      const url = savedData?._id 
        ? `/api/taxpayer-info/${savedData._id}`
        : '/api/taxpayer-info';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to save taxpayer information');
      }

      const result = await response.json();
      setSavedData(result.taxpayer);
      setSubmitSuccess(true);
      setIsEditMode(false);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Failed to save information');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = () => {
    setIsEditMode(true);
    if (savedData) {
      populateFormData(savedData);
    }
  };

  const handleCancel = () => {
    setIsEditMode(false);
    if (savedData) {
      populateFormData(savedData);
    }
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            Loading...
          </div>
        </div>
      </div>
    );
  }

  const ViewMode = () => (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Taxpayer Information
        </h2>
        <button
          onClick={handleEdit}
          className="flex items-center gap-2 px-4 py-2 text-sm text-blue-600 hover:text-blue-700"
        >
          <PencilIcon className="h-5 w-5" />
          Edit Information
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-medium text-gray-900 dark:text-white mb-4">Personal Information</h3>
          <dl className="space-y-3">
            <div>
              <dt className="text-sm text-gray-500">Name</dt>
              <dd className="text-sm text-gray-900 dark:text-gray-100">
                {firstName} {lastName}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">SSN / TIN</dt>
              <dd className="text-sm text-gray-900 dark:text-gray-100">{ssn}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Date of Birth</dt>
              <dd className="text-sm text-gray-900 dark:text-gray-100">{dob}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Phone</dt>
              <dd className="text-sm text-gray-900 dark:text-gray-100">{phone}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Email</dt>
              <dd className="text-sm text-gray-900 dark:text-gray-100">{email}</dd>
            </div>
            {isDependent && (
              <div>
                <dd className="text-sm text-gray-900 dark:text-gray-100">
                  ✓ Dependent
                </dd>
              </div>
            )}
          </dl>
        </div>

        <div>
          <h3 className="font-medium text-gray-900 dark:text-white mb-4">Address Information</h3>
          <dl className="space-y-3">
            <div>
              <dt className="text-sm text-gray-500">Address</dt>
              <dd className="text-sm text-gray-900 dark:text-gray-100">
                {address}
                {unitNo && `, Unit ${unitNo}`}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">City</dt>
              <dd className="text-sm text-gray-900 dark:text-gray-100">{city}</dd>
            </div>
            {hasForeignAddress ? (
              <>
                <div>
                  <dt className="text-sm text-gray-500">Country</dt>
                  <dd className="text-sm text-gray-900 dark:text-gray-100">{country}</dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500">State/Province/Region</dt>
                  <dd className="text-sm text-gray-900 dark:text-gray-100">{stateProvince}</dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500">Postal Code</dt>
                  <dd className="text-sm text-gray-900 dark:text-gray-100">{postalCode}</dd>
                </div>
              </>
            ) : (
              <>
                <div>
                  <dt className="text-sm text-gray-500">State</dt>
                  <dd className="text-sm text-gray-900 dark:text-gray-100">{stateProvince}</dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500">ZIP</dt>
                  <dd className="text-sm text-gray-900 dark:text-gray-100">{zip}</dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500">Residency State</dt>
                  <dd className="text-sm text-gray-900 dark:text-gray-100">{residencyState}</dd>
                </div>
              </>
            )}
          </dl>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            Primary Taxpayer Information
          </h1>
        </div>
        
        {submitSuccess && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-md">
            <p className="text-green-800">
              Your information has been saved successfully!
            </p>
          </div>
        )}

        {submitError && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-800">
              Error: {submitError}
            </p>
          </div>
        )}

        {isEditMode ? (
          <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Edit Information
              </h2>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-700"
                >
                  <XMarkIcon className="h-5 w-5" />
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  <CheckIcon className="h-5 w-5" />
                  {isSubmitting ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>

            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  First Name and Initial
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            {/* SSN and DOB */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  SSN / TIN
                </label>
                <input
                  type="text"
                  value={ssn}
                  onChange={(e) => setSSN(formatSSN(e.target.value))}
                  placeholder="___-__-____"
                  maxLength={11}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Date of Birth
                </label>
                <input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            {/* Contact Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Contact Phone Number
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(formatPhone(e.target.value))}
                  placeholder="(___) ___-____"
                  maxLength={14}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Contact Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            {/* Dependent Checkbox */}
            <div>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={isDependent}
                  onChange={(e) => setIsDependent(e.target.checked)}
                  className="form-checkbox h-5 w-5 text-blue-600"
                />
                <span className="text-gray-700 dark:text-gray-300">Check if you are a dependent</span>
              </label>
            </div>

            {/* Address Information */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Address
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Unit No
                  </label>
                  <input
                    type="text"
                    value={unitNo}
                    onChange={(e) => setUnitNo(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center space-x-3 mb-4">
                  <input
                    type="checkbox"
                    checked={hasForeignAddress}
                    onChange={(e) => setHasForeignAddress(e.target.checked)}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="text-gray-700 dark:text-gray-300">Do you have a foreign address?</span>
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                {hasForeignAddress ? (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Country
                      </label>
                      <input
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        State/Province/Region
                      </label>
                      <input
                        type="text"
                        value={stateProvince}
                        onChange={(e) => setStateProvince(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        State
                      </label>
                      <select
                        value={stateProvince}
                        onChange={(e) => setStateProvince(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      >
                        <option value="">Select a state</option>
                        {states.map((state) => (
                          <option key={state} value={state}>
                            {state}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        ZIP
                      </label>
                      <input
                        type="text"
                        value={zip}
                        onChange={(e) => setZip(formatZip(e.target.value))}
                        placeholder="_____-____"
                        maxLength={10}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Residency State
                      </label>
                      <select
                        value={residencyState}
                        onChange={(e) => setResidencyState(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      >
                        <option value="">Select a state</option>
                        {states.map((state) => (
                          <option key={state} value={state}>
                            {state}
                          </option>
                        ))}
                      </select>
                      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                        Note: The following states have no state income tax filing:
                        {noTaxStates.join(', ')}
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </form>
        ) : (
          <ViewMode />
        )}
      </div>
    </div>
  );
}
