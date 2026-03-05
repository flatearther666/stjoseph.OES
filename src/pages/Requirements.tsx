import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
interface RequirementItem {
  id: string;
  label: string;
  description: string;
  emoji: string;
  uploaded: boolean;
  fileName: string | null;
}
export function Requirements() {
  const [requirements, setRequirements] = useState<RequirementItem[]>([
  {
    id: 'birth_cert',
    label: 'Birth Certificate',
    description: 'PSA Authenticated Birth Certificate',
    emoji: '📜',
    uploaded: false,
    fileName: null,
    fileName: null
  },
  {
    id: 'barangay',
    label: 'Barangay Clearance',
    description: 'Latest Barangay Clearance for residency proof',
    emoji: '🏘️',
    uploaded: false,
    fileName: null,
    fileName: null
  },
  {
    id: 'immunization',
    label: 'Immunization Card',
    description: 'Copy of Baby Book / Vaccination Records',
    emoji: '💉',
    uploaded: false,
    fileName: null,
    fileName: null
  },
  {
    id: 'photo_id',
    label: 'Parent/Guardian ID',
    description: 'Valid Government ID of Guardian',
    emoji: '🪪',
    uploaded: false,
    fileName: null,
    fileName: null
  }]
  );
  const handleFileSelect = (id: string) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.docx';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        setRequirements((prev) =>
          prev.map((req) =>
            req.id === id ? { ...req, fileName: file.name } : req
          )
        );
      }
    };
    input.click();
  };

  const handleConfirmUpload = (id: string) => {
    // Simulate upload delay
    setTimeout(() => {
      setRequirements((prev) =>
        prev.map((req) =>
          req.id === id ? { ...req, uploaded: true, fileName: null } : req
        )
      );
    }, 800);
  };

  const handleCancelUpload = (id: string) => {
    setRequirements((prev) =>
      prev.map((req) => (req.id === id ? { ...req, fileName: null } : req))
    );
  };
  const uploadedCount = requirements.filter((r) => r.uploaded).length;
  const totalCount = requirements.length;
  const progress = uploadedCount / totalCount * 100;
  return (
    <div className="p-8 pb-24">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-800">
          Requirements Portal 📁
        </h1>
        <p className="text-gray-500 mt-1">
          Please upload the following documents to complete your enrollment.
        </p>
      </div>

      {/* Progress Card */}
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        className="bg-white rounded-2xl shadow-md p-6 mb-8 border border-gray-50">

        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-bold text-gray-800 text-lg">Upload Progress</h2>
            <p className="text-gray-500 text-sm">
              {uploadedCount} of {totalCount} documents uploaded
            </p>
          </div>
          <div className="text-right">
            <span className="text-3xl font-extrabold text-gray-800">
              {Math.round(progress)}%
            </span>
          </div>
        </div>
        <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#BAE6FD] to-[#BBF7D0] rounded-full"
            initial={{
              width: 0
            }}
            animate={{
              width: `${progress}%`
            }}
            transition={{
              duration: 0.5
            }} />

        </div>
      </motion.div>

      {/* Requirements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {requirements.map((req, index) =>
        <motion.div
          key={req.id}
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: index * 0.1
          }}
          className="bg-white rounded-2xl shadow-md p-6 border border-gray-50">

            <div className="flex items-start gap-4">
              <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-colors ${req.uploaded ? 'bg-[#BBF7D0]' : 'bg-[#FFFBEB]'}`}>

                {req.uploaded ? '✓' : req.emoji}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-800 mb-1">{req.label}</h3>
                <p className="text-sm text-gray-500 mb-4">{req.description}</p>

                <AnimatePresence mode="wait">
                  {req.uploaded ? (
                    <motion.div
                      key="uploaded"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-2 p-3 bg-[#BBF7D0]/20 rounded-xl"
                    >
                      <span className="text-green-600 font-bold text-sm">
                        Document Uploaded
                      </span>
                      <span className="text-green-600">✓</span>
                    </motion.div>
                  ) : req.fileName ? (
                    <motion.div
                      key="confirm"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 bg-gray-100 rounded-xl"
                    >
                      <p className="text-sm text-gray-700 mb-2 truncate">
                        {req.fileName}
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleConfirmUpload(req.id)}
                          className="flex-1 py-2 px-4 bg-green-500 text-white rounded-lg text-sm font-bold"
                        >
                          Confirm
                        </button>
                        <button
                          onClick={() => handleCancelUpload(req.id)}
                          className="flex-1 py-2 px-4 bg-red-500 text-white rounded-lg text-sm font-bold"
                        >
                          Cancel
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.button
                      key="upload"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onClick={() => handleFileSelect(req.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3 px-6 bg-[#BAE6FD] hover:bg-[#7DD3FC] rounded-xl font-bold text-gray-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
                    >
                      <span className="text-lg">📤</span>
                      Upload File
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>);

}