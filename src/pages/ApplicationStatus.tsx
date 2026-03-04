import React from 'react';
import { motion } from 'framer-motion';
import { useEnrollment } from '../context/EnrollmentContext';
import { useAuth } from '../context/AuthContext';
interface ApplicationStatusProps {
  onStartEnrollment: () => void;
}
export function ApplicationStatus({
  onStartEnrollment
}: ApplicationStatusProps) {
  const { user } = useAuth();
  const { getStudentEnrollment } = useEnrollment();
  // In a real app, we'd pass the user ID. Here we just get the latest enrollment.
  const enrollment = getStudentEnrollment(user?.name || '');
  if (!enrollment) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <motion.div
          initial={{
            scale: 0
          }}
          animate={{
            scale: 1
          }}
          className="w-32 h-32 bg-[#FBCFE8] rounded-full flex items-center justify-center mb-6">

          <span className="text-6xl">📝</span>
        </motion.div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          No Application Found
        </h2>
        <p className="text-gray-500 mb-8 max-w-md">
          You haven't submitted an enrollment application yet. Start your
          journey with St. Joseph Daycare today!
        </p>
        <button
          onClick={onStartEnrollment}
          className="bg-[#BAE6FD] hover:bg-[#7DD3FC] px-8 py-4 rounded-full font-bold text-gray-800 text-lg shadow-md hover:shadow-lg transition-all">

          Start Enrollment
        </button>
      </div>);

  }
  const steps = [
  {
    label: 'Submitted',
    status: 'completed'
  },
  {
    label: 'Under Review',
    status: enrollment.status === 'Pending' ? 'current' : 'completed'
  },
  {
    label: 'Decision',
    status: enrollment.status === 'Pending' ? 'upcoming' : 'completed'
  }];

  return (
    <div className="p-8 pb-24">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-800">
          Application Status 📊
        </h1>
        <p className="text-gray-500 mt-1">
          Track the status of your enrollment application.
        </p>
      </div>

      {/* Status Card */}
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-gray-50">

        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-1">
              {enrollment.childFirstName} {enrollment.childLastName}
            </h2>
            <p className="text-gray-500 font-medium">{enrollment.program}</p>
          </div>
          <div
            className={`px-4 py-2 rounded-full font-bold text-sm ${enrollment.status === 'Approved' ? 'bg-[#BBF7D0] text-green-800' : enrollment.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>

            {enrollment.status.toUpperCase()}
          </div>
        </div>

        {/* Tracker */}
        <div className="relative flex justify-between items-center mb-12 px-4">
          {/* Line */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-100 -z-10" />

          {steps.map((step, index) =>
          <div
            key={index}
            className="flex flex-col items-center bg-white px-2">

              <div
              className={`w-10 h-10 rounded-full flex items-center justify-center border-4 mb-2 ${step.status === 'completed' ? 'bg-[#BAE6FD] border-[#BAE6FD] text-white' : step.status === 'current' ? 'bg-white border-[#BAE6FD]' : 'bg-gray-100 border-gray-200'}`}>

                {step.status === 'completed' && '✓'}
                {step.status === 'current' &&
              <div className="w-3 h-3 bg-[#BAE6FD] rounded-full" />
              }
              </div>
              <span
              className={`text-xs font-bold ${step.status === 'upcoming' ? 'text-gray-400' : 'text-gray-700'}`}>

                {step.label}
              </span>
            </div>
          )}
        </div>

        {/* Checklist */}
        <div className="bg-[#FFFBEB] rounded-xl p-6">
          <h3 className="font-bold text-gray-800 mb-4">
            Application Checklist
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-[#BBF7D0] flex items-center justify-center text-xs">
                ✓
              </div>
              <span className="text-gray-700 font-medium">
                Application Form Submitted
              </span>
              <span className="text-xs text-gray-400 ml-auto">
                {new Date(enrollment.submittedAt).toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-[#BBF7D0] flex items-center justify-center text-xs">
                ✓
              </div>
              <span className="text-gray-700 font-medium">
                Requirements Uploaded
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${enrollment.status !== 'Pending' ? 'bg-[#BBF7D0]' : 'bg-yellow-200'}`}>

                {enrollment.status !== 'Pending' ? '✓' : '•'}
              </div>
              <span className="text-gray-700 font-medium">Admin Review</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>);

}