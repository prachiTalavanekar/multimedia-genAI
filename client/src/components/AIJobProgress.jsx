import { useEffect, useState } from 'react';
import { aiService } from '../services/aiService';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';

const AIJobProgress = ({ jobId, onComplete }) => {
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!jobId) return;

    const checkJobStatus = async () => {
      try {
        const jobData = await aiService.getJobStatus(jobId);
        setJob(jobData);

        if (jobData.status === 'completed') {
          setLoading(false);
          if (onComplete) onComplete(jobData);
        } else if (jobData.status === 'failed') {
          setLoading(false);
        } else {
          // Continue polling if still processing
          setTimeout(checkJobStatus, 3000);
        }
      } catch (error) {
        console.error('Error checking job status:', error);
        setLoading(false);
      }
    };

    checkJobStatus();
  }, [jobId, onComplete]);

  if (!job) return null;

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-light">
          {job.jobType.replace(/-/g, ' ').toUpperCase()}
        </h3>
        {job.status === 'completed' && <CheckCircle className="text-green-500" size={24} />}
        {job.status === 'failed' && <XCircle className="text-red-500" size={24} />}
        {job.status === 'processing' && <Loader2 className="text-secondary animate-spin" size={24} />}
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-400 mb-2">
          <span>Progress</span>
          <span>{job.progress}%</span>
        </div>
        <div className="w-full bg-white/10 rounded-full h-2">
          <div
            className="bg-gradient-primary h-2 rounded-full transition-all duration-500"
            style={{ width: `${job.progress}%` }}
          ></div>
        </div>
      </div>

      {/* Status */}
      <div className="text-sm text-gray-400">
        <p>Status: <span className="text-light capitalize">{job.status}</span></p>
        {job.error && (
          <p className="text-red-400 mt-2">Error: {job.error.message}</p>
        )}
      </div>

      {/* Result */}
      {job.status === 'completed' && job.outputData?.resultUrl && (
        <div className="mt-4">
          <a
            href={job.outputData.resultUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-block"
          >
            View Result
          </a>
        </div>
      )}
    </div>
  );
};

export default AIJobProgress;
