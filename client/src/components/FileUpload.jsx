import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X } from 'lucide-react';

const FileUpload = ({ onFilesSelected, acceptedTypes = 'image/*', maxFiles = 10, files = [] }) => {
  const onDrop = useCallback((acceptedFiles) => {
    onFilesSelected(acceptedFiles);
  }, [onFilesSelected]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: acceptedTypes,
    maxFiles,
    multiple: maxFiles > 1
  });

  const removeFile = (index) => {
    const newFiles = files.filter((_, i) => i !== index);
    onFilesSelected(newFiles);
  };

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
          isDragActive
            ? 'border-secondary bg-secondary/10'
            : 'border-white/20 hover:border-secondary/50'
        }`}
      >
        <input {...getInputProps()} />
        <Upload className="mx-auto mb-4 text-secondary" size={48} />
        {isDragActive ? (
          <p className="text-light">Drop the files here...</p>
        ) : (
          <div>
            <p className="text-light mb-2">Drag & drop files here, or click to select</p>
            <p className="text-sm text-gray-400">
              Supports: {acceptedTypes} (Max {maxFiles} files)
            </p>
          </div>
        )}
      </div>

      {/* Preview uploaded files */}
      {files.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {files.map((file, index) => (
            <div key={index} className="relative group">
              <div className="aspect-square rounded-lg overflow-hidden bg-white/5">
                {file.type?.startsWith('image/') ? (
                  <img
                    src={URL.createObjectURL(file)}
                    alt={file.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-xs text-gray-400">{file.name}</span>
                  </div>
                )}
              </div>
              <button
                onClick={() => removeFile(index)}
                className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={16} />
              </button>
              <p className="text-xs text-gray-400 mt-1 truncate">{file.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
