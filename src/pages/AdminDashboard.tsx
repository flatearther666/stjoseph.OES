import React, { createElement } from 'react';
import { motion } from 'framer-motion';
import { useEnrollment } from '../context/EnrollmentContext';
import { DownloadIcon } from 'lucide-react';
export function AdminDashboard() {
  const { enrollments } = useEnrollment();
  const handleDownloadCSV = () => {
    const headers = [
    'Last Name',
    'First Name',
    'Program',
    'Role',
    'Status',
    'Date Enrolled'];

    const rows = enrollments.map((e) => [
    e.childLastName,
    e.childFirstName,
    e.program,
    e.role,
    e.status,
    new Date(e.submittedAt).toLocaleDateString()]
    );
    const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.join(','))].
    join('\n');
    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'masterlist.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  return (
    <div className="p-8 pb-24">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-800">
            Classroom Overview 🏫
          </h1>
          <p className="text-gray-500 mt-1">Manage students and enrollments.</p>
        </div>
        <button
          onClick={handleDownloadCSV}
          className="bg-[#BAE6FD] hover:bg-[#7DD3FC] px-6 py-3 rounded-xl font-bold text-gray-800 flex items-center gap-2 transition-colors shadow-sm">

          <DownloadIcon className="w-5 h-5" />
          Download Masterlist
        </button>
      </div>

      {/* Hero Card */}
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        className="bg-gradient-to-r from-[#FBCFE8] to-[#F9A8D4] rounded-3xl p-8 mb-10 text-white shadow-lg relative overflow-hidden">

        <div className="absolute right-0 top-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-16 -mt-16" />
        <div className="relative z-10">
          <h2 className="text-4xl font-extrabold mb-2 text-gray-800">
            Sampaguita Classroom 🌸
          </h2>
          <p className="text-gray-800 font-medium opacity-80 text-lg mb-8">
            Pre-Kindergarten 1
          </p>

          <div className="flex items-end gap-3">
            <motion.span
              initial={{
                opacity: 0,
                scale: 0.5
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              transition={{
                type: 'spring',
                stiffness: 100,
                delay: 0.2
              }}
              className="text-7xl font-extrabold text-gray-800">

              {enrollments.length}
            </motion.span>
            <span className="text-xl font-bold text-gray-800 mb-2 opacity-70">
              Total Students
            </span>
          </div>
        </div>
      </motion.div>

      {/* Masterlist Table */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h3 className="font-bold text-gray-800 text-lg">Masterlist</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  #
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Last Name
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  First Name
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Program
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {enrollments.length === 0 ?
              <tr>
                  <td
                  colSpan={6}
                  className="px-6 py-12 text-center text-gray-500">

                    No students enrolled yet.
                  </td>
                </tr> :

              enrollments.map((student, index) =>
              <motion.tr
                key={student.id}
                initial={{
                  opacity: 0,
                  x: -20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                transition={{
                  delay: index * 0.05
                }}
                className={index % 2 === 0 ? 'bg-white' : 'bg-[#FFFBEB]'}>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-medium">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-800">
                      {student.childLastName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                      {student.childFirstName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {student.program}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                    className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full ${student.status === 'Approved' ? 'bg-[#BBF7D0] text-green-800' : student.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>

                        {student.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(student.submittedAt).toLocaleDateString()}
                    </td>
                  </motion.tr>
              )
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>);

}