'use client';

import { useState } from 'react';

interface W2FormData {
  employeeSSN: string;
  employeeName: string;
  employeeAddress: string;
  employeeZip: string;
  employerEIN: string;
  employerName: string;
  employerAddress: string;
  employerZip: string;
  controlNumber: string;
  wages: string;
  federalTax: string;
  socialSecurityWages: string;
  socialSecurityTax: string;
  medicareWages: string;
  medicareTax: string;
  socialSecurityTips: string;
  allocatedTips: string;
  dependentCare: string;
  nonqualifiedPlans: string;
  box12: Array<{
    code: string;
    amount: string;
  }>;
  statutoryEmployee: boolean;
  retirementPlan: boolean;
  thirdPartySickPay: boolean;
  other: string;
  stateLocalRows: Array<{
    state: string;
    employerStateId: string;
    stateWages: string;
    stateTax: string;
    localWages: string;
    localTax: string;
    locality: string;
  }>;
}

export default function W2InformationPage() {
  const [formData, setFormData] = useState<W2FormData>({
    employeeSSN: '',
    employeeName: '',
    employeeAddress: '',
    employeeZip: '',
    employerEIN: '',
    employerName: '',
    employerAddress: '',
    employerZip: '',
    controlNumber: '',
    wages: '',
    federalTax: '',
    socialSecurityWages: '',
    socialSecurityTax: '',
    medicareWages: '',
    medicareTax: '',
    socialSecurityTips: '',
    allocatedTips: '',
    dependentCare: '',
    nonqualifiedPlans: '',
    box12: [],
    statutoryEmployee: false,
    retirementPlan: false,
    thirdPartySickPay: false,
    other: '',
    stateLocalRows: [
      {
        state: '',
        employerStateId: '',
        stateWages: '',
        stateTax: '',
        localWages: '',
        localTax: '',
        locality: ''
      }
    ]
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const addBox12Entry = () => {
    setFormData(prev => ({
      ...prev,
      box12: [...prev.box12, { code: '', amount: '' }]
    }));
  };

  const updateBox12Entry = (index: number, field: 'code' | 'amount', value: string) => {
    setFormData(prev => ({
      ...prev,
      box12: prev.box12.map((entry, i) =>
        i === index ? { ...entry, [field]: value } : entry
      )
    }));
  };

  const addStateLocalRow = () => {
    if (formData.stateLocalRows.length < 2) {
      setFormData(prev => ({
        ...prev,
        stateLocalRows: [
          ...prev.stateLocalRows,
          {
            state: '',
            employerStateId: '',
            stateWages: '',
            stateTax: '',
            localWages: '',
            localTax: '',
            locality: ''
          }
        ]
      }));
    }
  };

  const updateStateLocalRow = (
    index: number,
    field: keyof W2FormData['stateLocalRows'][number],
    value: string
  ) => {
    setFormData(prev => ({
      ...prev,
      stateLocalRows: prev.stateLocalRows.map((row, i) =>
        i === index ? { ...row, [field]: value } : row
      )
    }));
  };

  const removeStateLocalRow = (index: number) => {
    setFormData(prev => ({
      ...prev,
      stateLocalRows: prev.stateLocalRows.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log(formData);
  };

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            W-2 Wage and Tax Statement
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Enter your W-2 information exactly as it appears on your form.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Employee Information Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Employee Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  a. Employee&apos;s Social Security Number
                </label>
                <input
                  type="text"
                  name="employeeSSN"
                  value={formData.employeeSSN}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="XXX-XX-XXXX"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  e. Employee&apos;s Name
                </label>
                <input
                  type="text"
                  name="employeeName"
                  value={formData.employeeName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="First name, MI, Last name"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  f. Employee&apos;s Address
                </label>
                <input
                  type="text"
                  name="employeeAddress"
                  value={formData.employeeAddress}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Street address"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  ZIP Code
                </label>
                <input
                  type="text"
                  name="employeeZip"
                  value={formData.employeeZip}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="ZIP code"
                />
              </div>
            </div>
          </div>

          {/* Employer Information Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Employer Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  b. Employer Identification Number (EIN)
                </label>
                <input
                  type="text"
                  name="employerEIN"
                  value={formData.employerEIN}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="XX-XXXXXXX"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  c. Employer&apos;s Name
                </label>
                <input
                  type="text"
                  name="employerName"
                  value={formData.employerName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Employer's name"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Employer&apos;s Address
                </label>
                <input
                  type="text"
                  name="employerAddress"
                  value={formData.employerAddress}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Street address"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  ZIP Code
                </label>
                <input
                  type="text"
                  name="employerZip"
                  value={formData.employerZip}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="ZIP code"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  d. Control Number
                </label>
                <input
                  type="text"
                  name="controlNumber"
                  value={formData.controlNumber}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Optional"
                />
              </div>
            </div>
          </div>

          {/* Wages and Tax Information Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Wages and Tax Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  1. Wages, Tips, Other Compensation
                </label>
                <input
                  type="text"
                  name="wages"
                  value={formData.wages}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="$"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  2. Federal Income Tax Withheld
                </label>
                <input
                  type="text"
                  name="federalTax"
                  value={formData.federalTax}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="$"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  3. Social Security Wages
                </label>
                <input
                  type="text"
                  name="socialSecurityWages"
                  value={formData.socialSecurityWages}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="$"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  4. Social Security Tax Withheld
                </label>
                <input
                  type="text"
                  name="socialSecurityTax"
                  value={formData.socialSecurityTax}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="$"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  5. Medicare Wages and Tips
                </label>
                <input
                  type="text"
                  name="medicareWages"
                  value={formData.medicareWages}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="$"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  6. Medicare Tax Withheld
                </label>
                <input
                  type="text"
                  name="medicareTax"
                  value={formData.medicareTax}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="$"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  7. Social Security Tips
                </label>
                <input
                  type="text"
                  name="socialSecurityTips"
                  value={formData.socialSecurityTips}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="$"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  8. Allocated Tips
                </label>
                <input
                  type="text"
                  name="allocatedTips"
                  value={formData.allocatedTips}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="$"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  10. Dependent Care Benefits
                </label>
                <input
                  type="text"
                  name="dependentCare"
                  value={formData.dependentCare}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="$"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  11. Nonqualified Plans
                </label>
                <input
                  type="text"
                  name="nonqualifiedPlans"
                  value={formData.nonqualifiedPlans}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="$"
                />
              </div>
            </div>
          </div>

          {/* Box 12 Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Box 12 (Codes)</h2>
            <div className="space-y-4">
              {formData.box12.map((entry, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Code
                    </label>
                    <input
                      type="text"
                      value={entry.code}
                      onChange={(e) => updateBox12Entry(index, 'code', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter code"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Amount
                    </label>
                    <input
                      type="text"
                      value={entry.amount}
                      onChange={(e) => updateBox12Entry(index, 'amount', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="$"
                    />
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={addBox12Entry}
                className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Add Box 12 Entry
              </button>
            </div>
          </div>

          {/* Box 13 Checkboxes */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Box 13</h2>
            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="statutoryEmployee"
                  checked={formData.statutoryEmployee}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                  Statutory Employee
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="retirementPlan"
                  checked={formData.retirementPlan}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                  Retirement Plan
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="thirdPartySickPay"
                  checked={formData.thirdPartySickPay}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                  Third-party Sick Pay
                </label>
              </div>
            </div>
          </div>

          {/* Box 14 Other */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Box 14 (Other)</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Other
              </label>
              <input
                type="text"
                name="other"
                value={formData.other}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter other information"
              />
            </div>
          </div>

          {/* State and Local Tax Information */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">State and Local Tax Information</h2>
              <span className="text-sm text-gray-500">Up to two rows per W-2</span>
            </div>

            <div className="space-y-8">
              {formData.stateLocalRows.map((row, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      15. State
                    </label>
                    <input
                      type="text"
                      value={row.state}
                      onChange={(e) => updateStateLocalRow(index, 'state', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="State"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Employer&apos;s State ID Number
                    </label>
                    <input
                      type="text"
                      value={row.employerStateId}
                      onChange={(e) => updateStateLocalRow(index, 'employerStateId', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="State ID"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      16. State Wages, Tips, etc.
                    </label>
                    <input
                      type="text"
                      value={row.stateWages}
                      onChange={(e) => updateStateLocalRow(index, 'stateWages', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="$"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      17. State Income Tax
                    </label>
                    <input
                      type="text"
                      value={row.stateTax}
                      onChange={(e) => updateStateLocalRow(index, 'stateTax', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="$"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      18. Local Wages, Tips, etc.
                    </label>
                    <input
                      type="text"
                      value={row.localWages}
                      onChange={(e) => updateStateLocalRow(index, 'localWages', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="$"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      19. Local Income Tax
                    </label>
                    <input
                      type="text"
                      value={row.localTax}
                      onChange={(e) => updateStateLocalRow(index, 'localTax', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="$"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      20. Locality Name
                    </label>
                    <input
                      type="text"
                      value={row.locality}
                      onChange={(e) => updateStateLocalRow(index, 'locality', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Locality"
                    />
                  </div>

                  <div className="md:col-span-2 flex justify-end gap-3">
                    {formData.stateLocalRows.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeStateLocalRow(index)}
                        className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-md hover:bg-gray-200"
                      >
                        Remove row
                      </button>
                    )}
                    {formData.stateLocalRows.length < 2 && index === formData.stateLocalRows.length - 1 && (
                      <button
                        type="button"
                        onClick={addStateLocalRow}
                        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                      >
                        Add another state/local row
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Save W-2 Information
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
