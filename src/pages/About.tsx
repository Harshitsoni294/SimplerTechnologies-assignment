import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Lightbulb, Users, Rocket, Code, Globe, Zap } from 'lucide-react';

export const About = () => {
  const stats = [
    { value: "99.9%", label: "Uptime", icon: Zap },
    { value: "500+", label: "Projects", icon: Code }
  ];

  const values = [
    {
      icon: Lightbulb,
      title: "Innovation First",
      description: "We constantly push the boundaries of what's possible, embracing cutting-edge technologies and creative solutions."
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Our community is at the heart of everything we do. We believe in collaborative growth and shared success."
    },
    {
      icon: Target,
      title: "Quality Focused",
      description: "We never compromise on quality. Every product, feature, and interaction is crafted with meticulous attention to detail."
    },
    {
      icon: Rocket,
      title: "Future Ready",
      description: "We build for tomorrow, anticipating trends and preparing our users for the next wave of technological advancement."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="relative container mx-auto px-4 py-20 max-w-6xl">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-6 py-3 rounded-full mb-8">
            <Target className="h-5 w-5" />
            <span className="text-sm font-medium">Our Story</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-8 text-gray-900">
            About <span className="text-blue-600">Simpler Technologies</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Simpler Technologies is a leading ERP solutions provider helping businesses streamline operations and drive efficiency.
Since joining forces with Salesforce, it delivers enterprise software aligned with global cloud and CRM standards.
With trusted clients across industries, Simpler Technologies empowers organizations to scale smarter and faster.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-2 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="p-6 text-center rounded-xl bg-white border border-gray-200 hover:shadow-md transition">
              <stat.icon className="h-8 w-8 text-blue-600 mx-auto mb-4 transition-transform" />
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Mission Section */}
        <div className="mb-20">
          <div>
            <Card className="bg-white border border-gray-200 shadow-sm">
              <CardHeader className="text-center pb-8">
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 border border-gray-200">
                  <Target className="h-10 w-10 text-blue-600" />
                </div>
                <CardTitle className="text-4xl md:text-5xl text-gray-900 mb-4">Our Mission</CardTitle>
                <CardDescription className="text-xl text-gray-600">
                Simplifying enterprise growth with smart, scalable ERP solutions
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center px-8 pb-8">
                <p className="text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto">
                Our mission at Simpler Technologies is to empower businesses of all sizes to operate with greater efficiency, clarity, and agility by providing world-class ERP solutions. We are dedicated to simplifying complex enterprise processes through innovation, seamless integration, and user-focused design. Beyond technology, our mission is to build trust, foster collaboration, and enable organizations to grow sustainably in a rapidly evolving digital world.
                </p>
                
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                  <div className="p-6 rounded-xl bg-white border border-gray-200 hover:shadow-md transition">
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-3 text-gray-900">
                      <Lightbulb className="h-6 w-6 text-blue-600" />
                      Innovation
                    </h3>
                    <p className="text-gray-600">
                    We embrace innovation to create smarter ERP solutions that adapt to evolving business needs.
                    Our focus is on driving efficiency with cutting-edge technology and seamless integration.
                    </p>
                  </div>
                  
                  <div className="p-6 rounded-xl bg-white border border-gray-200 hover:shadow-md transition">
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-3 text-gray-900">
                      <Users className="h-6 w-6 text-blue-600" />
                      Accessibility
                    </h3>
                    <p className="text-gray-600">
                    We believe technology should be accessible to every business, big or small.
                    Our ERP solutions are designed to be user-friendly, affordable, and scalable for all.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide every decision we make and every product we build
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="p-8 rounded-xl bg-white border border-gray-200 hover:shadow-md transition">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                    <value.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-3 text-gray-900">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Vision Section */}
        <div className="text-center">
          <div className="p-12 max-w-4xl mx-auto rounded-2xl bg-white border border-gray-200 shadow-sm">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full mb-6">
                <Rocket className="h-5 w-5" />
                <span className="text-sm font-medium">Looking Ahead</span>
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Vision for Tomorrow</h2>
            </div>
            
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              We envision a future where technology seamlessly integrates with human creativity and ambition. 
              A world where complex problems are solved through elegant, simple interfaces, and where innovation 
              is democratized for creators, entrepreneurs, and dreamers everywhere.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2 text-gray-900">Global Impact</h3>
                <p className="text-sm text-gray-600">Touching lives across continents</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2 text-gray-900">Endless Innovation</h3>
                <p className="text-sm text-gray-600">Constantly pushing boundaries</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2 text-gray-900">Human-Centered</h3>
                <p className="text-sm text-gray-600">Technology that serves humanity</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};