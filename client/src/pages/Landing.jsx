import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Image, 
  Video, 
  Box, 
  TrendingUp, 
  Zap,
  CheckCircle 
} from 'lucide-react';

const Landing = () => {
  const features = [
    {
      icon: Image,
      title: 'AI Image Enhancement',
      description: 'Transform product images with AI-powered enhancement and background generation'
    },
    {
      icon: Video,
      title: 'Video Generation',
      description: 'Convert images to engaging videos or create from text descriptions'
    },
    {
      icon: Box,
      title: '3D Visualization',
      description: 'Generate stunning 3D product models from 2D images'
    },
    {
      icon: TrendingUp,
      title: 'Performance Analytics',
      description: 'Predict engagement, CTR, and optimize content for better results'
    },
    {
      icon: Zap,
      title: 'Creative Branding',
      description: 'AI-powered branding generator for professional marketing materials'
    },
    {
      icon: Sparkles,
      title: 'Multi-Platform Export',
      description: 'Export optimized content for all major e-commerce platforms'
    }
  ];

  const benefits = [
    'Save 80% time on content creation',
    'Increase engagement by 3x',
    'Professional quality without designers',
    'Unlimited creative variations',
    'Real-time performance predictions',
    'Multi-platform optimization'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 bg-gradient-to-br from-primary via-primary/90 to-secondary/80">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            <span className="gradient-text">GenCreative AI</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 mb-8 max-w-3xl mx-auto font-medium">
            Intelligent Multi-Modal Platform for Image, Video, and Advertisement 
            Content Generation in E-Commerce
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="btn-primary text-lg px-8 py-4">
              Get Started Free
            </Link>
            <Link to="/login" className="btn-outline text-lg px-8 py-4">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 gradient-text">
            Powerful AI Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="card hover:scale-105 transition-transform">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-200">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-white/5 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 gradient-text">
            Why Choose GenCreative AI?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle className="text-secondary flex-shrink-0 mt-1" size={24} />
                <p className="text-lg text-white">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 gradient-text">
            Ready to Transform Your E-Commerce Content?
          </h2>
          <p className="text-xl text-gray-100 mb-8 font-medium">
            Join thousands of sellers creating stunning content with AI
          </p>
          <Link to="/register" className="btn-primary text-lg px-8 py-4 inline-block">
            Start Creating Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 GenCreative AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
