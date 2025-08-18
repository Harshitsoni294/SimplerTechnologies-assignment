import { Users, Shield, TrendingUp, ArrowRight, Check, Zap, Globe } from 'lucide-react';
import { useProfiles } from '@/hooks/useProfiles';
import { useAuth } from '@/hooks/useAuth';
import { Link } from 'react-router-dom';

// Small avatar component for initials
const Avatar = ({ name, email }: { name?: string; email?: string }) => (
  <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-sm font-medium text-gray-700">
    {(name?.[0] || email?.[0] || 'U').toUpperCase()}
  </div>
);

const FeatureCard = ({ icon: Icon, title, description, highlight }) => (
  <div className={`p-8 rounded-2xl border transition-all duration-300 hover:shadow-lg ${
    highlight 
      ? 'bg-blue-50 border-blue-200 hover:border-blue-300' 
      : 'bg-white border-gray-200 hover:border-gray-300'
  }`}>
    <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 ${
      highlight ? 'bg-blue-500' : 'bg-gray-100'
    }`}>
      <Icon className={`w-6 h-6 ${highlight ? 'text-white' : 'text-gray-600'}`} />
    </div>
    <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);

const StatCard = ({ number, label, icon: Icon }) => (
  <div className="text-center">
    <div className="flex justify-center mb-4">
      <Icon className="w-8 h-8 text-blue-500" />
    </div>
    <div className="text-3xl font-bold text-gray-900 mb-1">{number}</div>
    <div className="text-sm text-gray-600 font-medium">{label}</div>
  </div>
);

const Index = () => {
  const { loading: profilesLoading, count: profilesCount, recentProfiles } = useProfiles();
  const { user } = useAuth();

  

  // Render without blocking; sections show graceful fallbacks while loading

  return (
    <div className="min-h-screen bg-gray-50">    
      {/* Hero Section */}
      <section className="pt-16 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            {/* Trust Badge with live count and avatars */}
            <div className="flex flex-col items-center gap-3 mb-8">
              <div className="inline-flex items-center bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
                <Shield className="w-4 h-4 mr-2" />
                Trusted by {(profilesCount ?? 0).toLocaleString()}+ Verified Users
              </div>
              <div className="flex -space-x-2">
                {(recentProfiles ?? []).slice(0, 4).map((p) => (
                  <div key={p.id} className="first:ml-0 ml-2">
                    <Avatar name={p.full_name} email={p.email} />
                  </div>
                ))}
                {Array.isArray(recentProfiles) && recentProfiles.length > 4 && (
                  <div className="first:ml-0 ml-2 w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-xs font-medium text-gray-700">
                    +{recentProfiles.length - 4}
                  </div>
                )}
                {profilesLoading && [1,2,3,4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200" />
                ))}
              </div>
            </div>
            
            {/* Main Headline */}
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Simplify Your
              <span className="text-blue-500 block">Business Operations</span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-3xl mx-auto">
            Empowering businesses with smart ERP solutions, seamlessly integrated into the Salesforce ecosystem.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex items-center justify-center gap-4">
              {user ? (
                <p className="text-lg text-gray-700">
                  Hey! <span className="text-blue-600 font-semibold">{(user.user_metadata as any)?.full_name || user.email}</span>, How is your day going?
                </p>
              ) : (
                <Link to="/auth">
                  <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center shadow-sm">
                    Sign In / Sign Up
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </button>
                </Link>
              )}
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-gray-200">
              <StatCard number={`${(profilesCount ?? 0).toLocaleString()}+`} label="Verified Users" icon={Users} />
              <StatCard number="99.9%" label="Uptime SLA" icon={Shield} />
              <StatCard number="2M+" label="Tasks Automated" icon={Zap} />
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section id="users-section" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet our users
            </h2>
            <p className="text-xl text-gray-600">
            Meet the people and businesses already exploring new possibilities here.
            </p>
          </div>
          
          
          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Recently Verified Users</h3>
              <p className="text-sm text-gray-700">{(profilesCount ?? 0).toLocaleString()}+ verified users</p>
            </div>
            <div className="relative">
              <div className="overflow-x-scroll overflow-y-hidden custom-h-scrollbar pb-2 [touch-action:pan-x] overscroll-x-contain">
                <div className="flex gap-4 snap-x snap-mandatory">
                  {profilesLoading && [1,2,3,4,5].map((i) => (
                    <div key={i} className="snap-start flex-shrink-0 w-64 bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
                      <div className="w-12 h-12 rounded-full bg-blue-600 text-white mx-auto"></div>
                      <div className="mt-3 h-4 bg-blue-100 rounded w-32 mx-auto"></div>
                      <div className="mt-2 h-3 bg-blue-100 rounded w-40 mx-auto"></div>
                    </div>
                  ))}
                  {!profilesLoading && (recentProfiles ?? []).map((p) => (
                    <div key={p.id} className="snap-start flex-shrink-0 w-64 bg-blue-50 border border-blue-200 rounded-xl p-6 text-center hover:shadow-md transition">
                      <div className="w-12 h-12 rounded-full bg-blue-600 text-white mx-auto flex items-center justify-center text-sm font-medium">
                        {(p.full_name?.[0] || p.email?.[0] || 'U').toUpperCase()}
                      </div>
                      <h4 className="mt-3 font-semibold text-gray-900 truncate">{p.full_name || 'User'}</h4>
                      <p className="text-sm text-gray-700 truncate">{p.email}</p>
                    </div>
                  ))}
                </div>
              </div>
              {/* Fade edges for visual scroll affordance (hidden on very small contrast backgrounds) */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-gray-50 to-transparent hidden sm:block" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-gray-50 to-transparent hidden sm:block" />
              {/* Small hint for mobile */}
              <div className="sm:hidden text-xs text-gray-500 mt-1">Swipe to see more →</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Why Leading Companies Choose Simpler Technologies
              </h2>
              <div className="space-y-4">
                {[
  'Proven ERP expertise with 10+ years of experience',
  'Trusted by top brands across multiple industries',
  'Seamlessly integrated with Salesforce ecosystem',
  'Flexible and scalable ERP solutions for growth',
  'Built with global standards and best practices',
  'Dedicated support and training for long-term success'
]
.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3">
                      <Check className="w-3 h-3 text-green-600" />
                    </div>
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Ready to Get Started?
                </h3>
                <p className="text-gray-600 mb-6">
                Let's discuss how we can help bring your vision to life with cutting-edge technology solutions.
                </p>
                <a href="mailto:harshitsoni2026@gmail.com"
                  className="block w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-semibold text-center transition-colors"
                >
                  Schedule a consultation
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">ST</span>
                </div>
                <span className="ml-2 text-xl font-bold">Simpler Technologies</span>
              </div>
              <p className="text-gray-400 max-w-md">
                Empowering businesses worldwide with intelligent automation solutions 
                that drive growth and operational excellence.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Features</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
                <li><a href="#" className="hover:text-white">Integrations</a></li>
                <li><a href="#" className="hover:text-white">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Press</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Simpler Technologies. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;