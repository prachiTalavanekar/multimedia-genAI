import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import AIJobProgress from '../components/AIJobProgress';
import { aiService } from '../services/aiService';
import toast from 'react-hot-toast';
import { 
  Wand2, 
  Image as ImageIcon, 
  Video, 
  Box, 
  TrendingUp,
  Sparkles 
} from 'lucide-react';

const AIStudio = () => {
  const [activeTab, setActiveTab] = useState('enhance');
  const [formData, setFormData] = useState({
    productId: '',
    imageUrl: '',
    prompt: '',
    style: 'professional',
    duration: 5,
    enhancementType: 'quality'
  });
  const [currentJobId, setCurrentJobId] = useState(null);
  const [loading, setLoading] = useState(false);

  const tabs = [
    { id: 'enhance', label: 'Image Enhancement', icon: Sparkles },
    { id: 'background', label: 'Background Gen', icon: ImageIcon },
    { id: 'text-to-image', label: 'Text to Image', icon: ImageIcon },
    { id: 'image-to-video', label: 'Image to Video', icon: Video },
    { id: 'text-to-video', label: 'Text to Video', icon: Video },
    { id: '3d', label: '3D Visualization', icon: Box },
    { id: 'analytics', label: 'Performance Prediction', icon: TrendingUp }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let response;

      switch (activeTab) {
        case 'enhance':
          response = await aiService.enhanceImage(
            formData.productId,
            formData.imageUrl,
            formData.enhancementType
          );
          break;
        case 'background':
          response = await aiService.generateBackground(
            formData.productId,
            formData.imageUrl,
            formData.style,
            formData.prompt
          );
          break;
        case 'text-to-image':
          response = await aiService.textToImage(
            formData.productId,
            formData.prompt,
            formData.style,
            { width: 1024, height: 1024 }
          );
          break;
        case 'image-to-video':
          response = await aiService.imageToVideo(
            formData.productId,
            formData.imageUrl,
            formData.duration,
            'zoom'
          );
          break;
        case 'text-to-video':
          response = await aiService.textToVideo(
            formData.productId,
            formData.prompt,
            formData.duration,
            formData.style
          );
          break;
        case '3d':
          response = await aiService.generate3D(
            formData.productId,
            formData.imageUrl,
            'standard'
          );
          break;
        case 'analytics':
          response = await aiService.predictPerformance(
            formData.productId,
            formData.imageUrl,
            'instagram',
            'general'
          );
          break;
        default:
          throw new Error('Invalid tab');
      }

      setCurrentJobId(response.jobId);
      toast.success('AI job started successfully!');
    } catch (error) {
      toast.error(error.message || 'Failed to start AI job');
    } finally {
      setLoading(false);
    }
  };

  const handleJobComplete = (job) => {
    toast.success('AI job completed!');
    setCurrentJobId(null);
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-light mb-2">AI Studio</h1>
          <p className="text-gray-400">Generate stunning content with AI</p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-primary text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="card">
            <h2 className="text-xl font-bold text-light mb-6">
              {tabs.find(t => t.id === activeTab)?.label}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-light mb-2">
                  Product ID
                </label>
                <input
                  type="text"
                  name="productId"
                  value={formData.productId}
                  onChange={handleChange}
                  className="input"
                  placeholder="Enter product ID"
                  required
                />
              </div>

              {['enhance', 'background', 'image-to-video', '3d', 'analytics'].includes(activeTab) && (
                <div>
                  <label className="block text-sm font-medium text-light mb-2">
                    Image URL
                  </label>
                  <input
                    type="url"
                    name="imageUrl"
                    value={formData.imageUrl}
                    onChange={handleChange}
                    className="input"
                    placeholder="https://example.com/image.jpg"
                    required
                  />
                </div>
              )}

              {['background', 'text-to-image', 'text-to-video'].includes(activeTab) && (
                <div>
                  <label className="block text-sm font-medium text-light mb-2">
                    Prompt
                  </label>
                  <textarea
                    name="prompt"
                    value={formData.prompt}
                    onChange={handleChange}
                    className="input"
                    rows="3"
                    placeholder="Describe what you want to generate..."
                    required
                  />
                </div>
              )}

              {['background', 'text-to-image', 'text-to-video'].includes(activeTab) && (
                <div>
                  <label className="block text-sm font-medium text-light mb-2">
                    Style
                  </label>
                  <select
                    name="style"
                    value={formData.style}
                    onChange={handleChange}
                    className="input"
                  >
                    <option value="professional">Professional</option>
                    <option value="lifestyle">Lifestyle</option>
                    <option value="minimalist">Minimalist</option>
                    <option value="vibrant">Vibrant</option>
                    <option value="luxury">Luxury</option>
                  </select>
                </div>
              )}

              {activeTab === 'enhance' && (
                <div>
                  <label className="block text-sm font-medium text-light mb-2">
                    Enhancement Type
                  </label>
                  <select
                    name="enhancementType"
                    value={formData.enhancementType}
                    onChange={handleChange}
                    className="input"
                  >
                    <option value="quality">Quality Enhancement</option>
                    <option value="color">Color Correction</option>
                    <option value="lighting">Lighting Adjustment</option>
                    <option value="upscale">Upscale Resolution</option>
                  </select>
                </div>
              )}

              {['image-to-video', 'text-to-video'].includes(activeTab) && (
                <div>
                  <label className="block text-sm font-medium text-light mb-2">
                    Duration (seconds)
                  </label>
                  <input
                    type="number"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    className="input"
                    min="3"
                    max="30"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary disabled:opacity-50"
              >
                {loading ? 'Processing...' : 'Generate with AI'}
              </button>
            </form>
          </div>

          {/* Job Progress */}
          <div>
            {currentJobId ? (
              <AIJobProgress jobId={currentJobId} onComplete={handleJobComplete} />
            ) : (
              <div className="card text-center py-12">
                <Wand2 className="mx-auto mb-4 text-secondary" size={48} />
                <h3 className="text-xl font-semibold text-light mb-2">
                  Ready to Create
                </h3>
                <p className="text-gray-400">
                  Fill in the form and click generate to start creating with AI
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AIStudio;
