import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, Globe } from 'lucide-react';

export const Contact = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const formspreeDirect = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;
  const formspreeId = import.meta.env.VITE_FORMSPREE_FORM_ID as string | undefined;
  const FORMSPREE_ENDPOINT = formspreeDirect || (formspreeId ? `https://formspree.io/f/${formspreeId}` : undefined);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!FORMSPREE_ENDPOINT) {
        throw new Error('Contact form endpoint is not configured. Set VITE_FORMSPREE_ENDPOINT or VITE_FORMSPREE_FORM_ID in your .env');
      }
      
      const payload = new FormData();
      payload.append('name', formData.name);
      payload.append('email', formData.email);
      payload.append('message', formData.message);
      payload.append('_subject', `New contact from ${formData.name || 'Website'}`);

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: payload,
      });

      if (response.ok) {
        toast({
          title: 'Message Sent Successfully! 🚀',
          description: 'We\'ll get back to you within 24 hours.',
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        // Try to read Formspree error for better debugging
        let detail = 'Failed to send message';
        try {
          const data = await response.json();
          if (data?.errors?.length) {
            detail = data.errors.map((e: any) => e.message).join(' ');
          }
        } catch {}
        throw new Error(detail);
      }
    } catch (error) {
      toast({
        title: 'Oops! Something went wrong',
        description: error instanceof Error ? error.message : 'Please try again or contact us directly.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Us",
      detail: "harshitsoni2026@gmail.com",
      description: "Drop us a line anytime",
      color: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: Phone,
      title: "Call Us",
      detail: "+91 84589 55735",
      description: "Mon-Fri, 9AM-6PM IST",
      color: "from-purple-500/20 to-pink-500/20"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      detail: "29-A, Saraswati Nagar, Audit Bhavan Gwalior, Madhya Pradesh – 474001",
      description: "Our headquarters",
      color: "from-pink-500/20 to-red-500/20"
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      detail: "Available 24/7",
      description: "Instant support",
      color: "from-green-500/20 to-emerald-500/20"
    }
  ];

  const quickStats = [
    { icon: Clock, label: "Avg Response Time", value: "< 2 hours" },
    { icon: Globe, label: "Global Support", value: "24/7" },
    { icon: MessageCircle, label: "Satisfaction Rate", value: "99.8%" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="relative container mx-auto px-4 py-20 max-w-7xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <a href="mailto:harshitsoni2026@gmail.com" className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-6 py-3 rounded-full mb-8 hover:bg-blue-100">
            <Mail className="h-5 w-5" />
            <span className="text-sm font-medium">Get in Touch</span>
          </a>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-8 text-gray-900">
            Contact <span className="text-blue-600">Us</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Have questions, ideas, or just want to say hello? We'd love to hear from you. 
            Our team is here to help you succeed.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {quickStats.map((stat, index) => (
            <div key={index} className="p-6 text-center rounded-xl bg-white border border-gray-200 hover:shadow-md transition">
              <stat.icon className="h-8 w-8 text-blue-600 mx-auto mb-4 transition-transform" />
              <div className="text-2xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Methods */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Reach Out Through</h2>
              <p className="text-gray-600 text-lg mb-8">
                Choose your preferred way to connect with our team
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contactMethods.map((method, index) => {
                const isEmail = method.title === 'Email Us';
                const Wrapper: any = isEmail ? 'a' : 'div';
                const props = isEmail ? { href: 'mailto:harshitsoni2026@gmail.com' } : {};
                return (
                  <Wrapper key={index} {...props} className="p-6 rounded-xl bg-white border border-gray-200 hover:shadow-md transition cursor-pointer">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                        <method.icon className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1 text-gray-900">{method.title}</h3>
                        <p className="text-blue-600 font-medium mb-1">{method.detail}</p>
                        <p className="text-sm text-gray-600">{method.description}</p>
                      </div>
                    </div>
                  </Wrapper>
                );
              })}
            </div>

            {/* Additional Info */}
            <div className="p-6 rounded-xl bg-white border border-gray-200">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
                <Globe className="h-5 w-5 text-blue-600" />
                Global Support
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our support team spans across multiple time zones to ensure you get help when you need it. 
                Whether you're in San Francisco or Singapore, we're here for you.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div>
              <Card className="bg-white border border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-3 text-gray-900">
                    <Send className="h-6 w-6 text-blue-600" />
                    Send us a Message
                  </CardTitle>
                  <CardDescription className="text-lg text-gray-600">
                    Fill out the form below and we'll get back to you lightning fast
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-base font-medium text-gray-800">Name</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        className="h-12 text-base text-black bg-white placeholder:text-gray-500 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Your full name"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-base font-medium text-gray-800">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="h-12 text-base text-black bg-white placeholder:text-gray-500 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-base font-medium text-gray-800">Message</Label>
                      <Textarea
                        id="message"
                        name="message"
                        rows={6}
                        value={formData.message}
                        onChange={handleChange}
                        className="text-base text-black resize-none bg-white placeholder:text-gray-500 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Tell us about your project, questions, or how we can help you..."
                        required
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full h-12 text-base bg-blue-500 hover:bg-blue-600 text-white" 
                      disabled={loading}
                    >
                      {loading ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                          Sending Message...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          Send Message
                          <Send className="h-4 w-4" />
                        </div>
                      )}
                    </Button>

                    <p className="text-sm text-gray-500 text-center">
                      By sending this message, you agree to our privacy policy and terms of service.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

    {/* Call to Action */}
    <div className="mt-20 text-center max-w-4xl mx-auto">
      <div className="p-12 rounded-2xl bg-white border border-gray-200 shadow-sm">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Start Your Project?</h2>
        <p className="text-xl text-gray-600 mb-8">
          Let's discuss how we can help bring your vision to life with cutting-edge technology solutions.
        </p>
        <a href="mailto:harshitsoni2026@gmail.com">
          <Button size="lg" className="text-lg px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white">
            Schedule a Consultation
          </Button>
        </a>
      </div>
    </div>
  </div>
</div>
);
};