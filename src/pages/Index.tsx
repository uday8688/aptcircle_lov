import { useState } from "react";
import { useSEO } from "@/hooks/useSEO";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Settings, 
  Calendar, 
  User,
  Building,
  Wrench,
  DollarSign,
  MessageSquare,
  Shield,
  Smartphone,
  ArrowRight,
  Star,
  CheckCircle,
  TrendingUp,
  Clock,
  MapPin,
  FileText,
  UserCheck,
  Zap,
  Droplets,
  ChevronLeft,
  ChevronRight,
  Mail,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Award,
  Heart,
  Globe
} from "lucide-react";

const Index = () => {
  useSEO('home');
  
  const [userRole, setUserRole] = useState<string | null>(null);
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const newFeatures = [
    {
      icon: Shield,
      title: "Background Verification",
      description: "Secure document verification system",
      link: "/background-verification",
      color: "bg-blue-500",
      badge: "New",
      badgeColor: "bg-blue-100 text-blue-800"
    },
    {
      icon: FileText,
      title: "Lease Extension",
      description: "Request 60-90 day lease extensions",
      link: "/lease-extension",
      color: "bg-green-500",
      badge: "Popular",
      badgeColor: "bg-green-100 text-green-800"
    },
    {
      icon: Zap,
      title: "Utility Payments",
      description: "Pay electricity, water, and gas bills",
      link: "/utility-payments",
      color: "bg-yellow-500",
      badge: "New",
      badgeColor: "bg-yellow-100 text-yellow-800"
    },
    {
      icon: UserCheck,
      title: "Service Provider Management",
      description: "Manage security, housekeeping, and other services",
      link: "/service-provider-management",
      color: "bg-purple-500",
      badge: "Featured",
      badgeColor: "bg-purple-100 text-purple-800"
    }
  ];

  const userTypes = [
    {
      type: "tenant",
      title: "Tenant",
      subtitle: "Simplify your apartment living experience",
      description: "Pay rent, report issues, and connect with neighbors effortlessly",
      icon: User,
      color: "bg-blue-500",
      benefits: ["Easy rent payments", "Quick maintenance requests", "Community features", "Digital receipts"],
      features: ["Pay rent online", "Report issues", "Community chat", "Announcements"]
    },
    {
      type: "owner",
      title: "Owner/Landlord", 
      subtitle: "Maximize your property investment returns",
      description: "Monitor properties, track income, and manage tenants efficiently",
      icon: Building,
      color: "bg-green-500",
      benefits: ["Income analytics", "Tenant management", "Property insights", "Automated collections"],
      features: ["Revenue tracking", "Tenant screening", "Maintenance oversight", "Financial reports"]
    },
    {
      type: "admin",
      title: "Admin/Manager",
      subtitle: "Complete control over your apartment community",
      description: "Full platform control, vendor coordination, and comprehensive analytics",
      icon: Settings,
      color: "bg-purple-500",
      benefits: ["Complete oversight", "Vendor management", "Advanced analytics", "User administration"],
      features: ["User management", "System analytics", "Vendor coordination", "Platform control"]
    },
    {
      type: "vendor",
      title: "Service Provider",
      subtitle: "Grow your service business efficiently",
      description: "Receive job assignments and manage service requests efficiently",
      icon: Wrench,
      color: "bg-orange-500",
      benefits: ["Job assignments", "Schedule management", "Payment tracking", "Customer reviews"],
      features: ["Job notifications", "Schedule calendar", "Invoice generation", "Performance metrics"]
    }
  ];

  const featureCategories = {
    residents: [
      {
        icon: DollarSign,
        title: "Smart Rent Management",
        description: "Automated reminders, digital payments, instant receipts",
        stats: "98% payment success rate"
      },
      {
        icon: Wrench,
        title: "Maintenance Ticketing",
        description: "Submit, track, and manage maintenance requests with photos",
        stats: "24hr average response time"
      },
      {
        icon: MessageSquare,
        title: "Community Hub",
        description: "Announcements, discussions, neighbor networking",
        stats: "85% user engagement"
      }
    ],
    owners: [
      {
        icon: Building,
        title: "Property Oversight",
        description: "Monitor occupancy, track performance, analyze revenue",
        stats: "15% higher occupancy rates"
      },
      {
        icon: Calendar,
        title: "Utility Management",
        description: "Track usage, split bills, coordinate payments",
        stats: "30% cost savings on average"
      },
      {
        icon: Shield,
        title: "Background Verification",
        description: "Secure document verification for tenants and vendors",
        stats: "Bank-level security"
      }
    ]
  };

  const testimonials = [
    { 
      name: "Priya Sharma", 
      role: "Tenant", 
      rating: 5, 
      text: "AptCircle has transformed how I manage my apartment life. Paying rent and reporting issues is now effortless!",
      location: "Bangalore",
      avatar: "PS",
      verified: true
    },
    { 
      name: "Rajesh Kumar", 
      role: "Property Owner", 
      rating: 5, 
      text: "Managing 3 properties has never been easier. The analytics and automated rent collection save me hours every month.",
      location: "Mumbai",
      avatar: "RK",
      verified: true
    },
    { 
      name: "Anita Desai", 
      role: "Building Manager", 
      rating: 5, 
      text: "The comprehensive dashboard and vendor management features have streamlined our entire operation.",
      location: "Delhi",
      avatar: "AD",
      verified: true
    },
    {
      name: "Vikram Singh",
      role: "Tenant",
      rating: 5,
      text: "The community features help me stay connected with neighbors. It's like having a digital society!",
      location: "Pune",
      avatar: "VS",
      verified: true
    }
  ];

  const stats = [
    { number: "15,000+", label: "Happy Users", icon: Users },
    { number: "750+", label: "Properties", icon: Building },
    { number: "98%", label: "Payment Success", icon: DollarSign },
    { number: "24hrs", label: "Avg Response", icon: Clock }
  ];

  const trustIndicators = [
    { icon: Shield, label: "Bank-Level Security" },
    { icon: Award, label: "ISO Certified" },
    { icon: Heart, label: "Customer Loved" },
    { icon: Globe, label: "India-Wide" }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNewsletterSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert("Thank you for subscribing! We'll keep you updated.");
      setEmail("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-sm border-b sticky top-0 z-50 transition-all duration-300">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3 animate-fade-in">
            <div className="relative">
              <Building className="h-8 w-8 text-blue-600 animate-pulse" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-ping"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors cursor-pointer">
                AptCircle
              </h1>
              <p className="text-xs text-gray-500 -mt-1">Smart Living Platform</p>
            </div>
            <Badge variant="secondary" className="bg-blue-100 text-blue-800 animate-bounce">v2.0</Badge>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" className="hover:scale-105 transition-transform" asChild>
              <Link to="/contact">Book Demo</Link>
            </Button>
            <Button variant="outline" className="hover:scale-105 transition-transform" asChild>
              <Link to="/login">Login</Link>
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-transform" asChild>
              <Link to="/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        className="relative container mx-auto px-4 py-20 text-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1)), url('https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm"></div>
        <div className="relative max-w-5xl mx-auto">
          <div className="animate-fade-in">
            <h2 className="text-6xl font-bold text-gray-900 mb-4 leading-tight">
              Community-Centric Apartment Management
            </h2>
            <p className="text-xl text-blue-600 font-medium mb-2">
              India's Most Loved Community Platform for Apartments
            </p>
            <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              Streamline rent collection, maintenance requests, and community engagement 
              for small to mid-sized apartment buildings across India.
            </p>
          </div>
          
          {/* Trust Indicators */}
          <div className="flex justify-center items-center space-x-8 mb-8 animate-fade-in">
            {trustIndicators.map((indicator, index) => (
              <div key={index} className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
                <indicator.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{indicator.label}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in bg-white/60 backdrop-blur-sm rounded-xl p-4 hover:bg-white/80 transition-all">
                <stat.icon className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                <div className="text-3xl font-bold text-gray-900">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-fade-in">
            <Button size="lg" variant="outline" className="text-lg px-8 py-4 bg-white/80 hover:bg-white hover:scale-105 transition-all" asChild>
              <Link to="/contact">
                Book a Demo
                <Calendar className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* New Features Section */}
      <section className="container mx-auto px-4 py-16 bg-white/70 backdrop-blur-sm">
        <div className="text-center mb-12">
          <h3 className="text-4xl font-bold text-gray-900 mb-4">
            🚀 Latest Features
          </h3>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our newest additions designed to enhance your apartment management experience
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {newFeatures.map((feature, index) => (
            <Card 
              key={index}
              className="group cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 border-0 bg-gradient-to-br from-white to-gray-50 overflow-hidden"
              onClick={() => navigate(feature.link)}
            >
              <CardHeader className="text-center relative">
                <Badge 
                  className={`absolute top-2 right-2 ${feature.badgeColor} text-xs px-2 py-1`}
                >
                  {feature.badge}
                </Badge>
                <div className={`w-20 h-20 ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-lg`}>
                  <feature.icon className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-xl font-semibold">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center mb-6 text-gray-600">
                  {feature.description}
                </CardDescription>
                <Button variant="outline" className="w-full group-hover:bg-blue-50 group-hover:border-blue-300 transition-all">
                  Explore Now <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* User Role Selection */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h3 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your Role
          </h3>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Select your role to explore personalized features and get started with AptCircle
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {userTypes.map((user, index) => (
            <Card 
              key={user.type}
              className="group transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border-2 border-gray-200 hover:border-blue-300 bg-white"
            >
              <CardHeader className="text-center">
                <div className={`w-20 h-20 ${user.color} rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-300 ${
                  'group-hover:scale-105'
                } shadow-lg`}>
                  <user.icon className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-xl font-semibold">{user.title}</CardTitle>
                <p className="text-sm text-blue-600 font-medium">{user.subtitle}</p>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center mb-4 text-gray-600">
                  {user.description}
                </CardDescription>
                <div className="space-y-2">
                  <h4 className="font-medium text-sm text-gray-700 mb-3">Key Features:</h4>
                  {user.features.map((feature, i) => (
                    <div key={i} className="flex items-center text-sm text-green-600">
                      <CheckCircle className="w-3 h-3 mr-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <p className="text-gray-600 mb-4">Ready to get started? Choose your entry point:</p>
          <div className="flex justify-center space-x-4">
            <Button variant="outline" size="lg" asChild>
              <Link to="/login">
                Login to Your Account
              </Link>
            </Button>
            <Button size="lg" asChild>
              <Link to="/signup">
                Create New Account
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Comprehensive Features */}
      <section className="container mx-auto px-4 py-16 bg-white/70 backdrop-blur-sm">
        <div className="text-center mb-12">
          <h3 className="text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Features
          </h3>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to manage your apartment community efficiently
          </p>
        </div>

        {/* For Residents */}
        <div className="mb-16">
          <h4 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            <User className="w-6 h-6 inline mr-2 text-blue-600" />
            For Residents
          </h4>
          <div className="grid md:grid-cols-3 gap-8">
            {featureCategories.residents.map((feature, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-0 bg-gradient-to-br from-white to-blue-50"
                onMouseEnter={() => setHoveredFeature(index)}
                onMouseLeave={() => setHoveredFeature(null)}
              >
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className={`p-3 rounded-xl bg-blue-100 transition-all duration-300 ${hoveredFeature === index ? 'bg-blue-200 scale-110' : ''}`}>
                      <feature.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-3 text-gray-600">{feature.description}</CardDescription>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    {feature.stats}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* For Owners/Admins */}
        <div>
          <h4 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            <Building className="w-6 h-6 inline mr-2 text-green-600" />
            For Owners & Admins
          </h4>
          <div className="grid md:grid-cols-3 gap-8">
            {featureCategories.owners.map((feature, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-0 bg-gradient-to-br from-white to-green-50"
                onMouseEnter={() => setHoveredFeature(index + 10)}
                onMouseLeave={() => setHoveredFeature(null)}
              >
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className={`p-3 rounded-xl bg-green-100 transition-all duration-300 ${hoveredFeature === index + 10 ? 'bg-green-200 scale-110' : ''}`}>
                      <feature.icon className="w-6 h-6 text-green-600" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-3 text-gray-600">{feature.description}</CardDescription>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                    {feature.stats}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h3 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Users Say
          </h3>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real feedback from our community members across India
          </p>
        </div>
        
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
            <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}>
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 p-8 text-center">
                  <div className="flex justify-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <blockquote className="text-xl text-gray-700 italic mb-6 leading-relaxed">
                    "{testimonial.text}"
                  </blockquote>
                  <div className="flex items-center justify-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {testimonial.avatar}
                    </div>
                    <div className="text-left">
                      <div className="flex items-center space-x-2">
                        <p className="font-semibold text-gray-900">{testimonial.name}</p>
                        {testimonial.verified && (
                          <CheckCircle className="w-4 h-4 text-blue-500" />
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                      <p className="text-xs text-gray-500 flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Carousel Controls */}
          <button 
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <button 
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all hover:scale-110"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>
          
          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentTestimonial ? 'bg-blue-600 scale-125' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 p-12 text-center text-white shadow-2xl">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative max-w-3xl mx-auto">
            <h3 className="text-5xl font-bold mb-6 leading-tight">
              Simplify Your Apartment Living Today
            </h3>
            <p className="text-xl mb-8 opacity-90 leading-relaxed">
              Join thousands of satisfied users across India who have transformed their apartment management with AptCircle.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4 hover:scale-105 transition-all font-semibold" asChild>
                <Link to="/contact">
                  Schedule a Demo
                  <Calendar className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-5 gap-8">
            {/* Brand Section */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <Building className="h-8 w-8 animate-pulse text-blue-400" />
                <div>
                  <span className="text-2xl font-bold">AptCircle</span>
                  <p className="text-sm text-gray-300 -mt-1">Smart Living Platform</p>
                </div>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Simplifying apartment management for modern communities across India. 
                Trusted by thousands of residents, owners, and service providers.
              </p>
              <div className="flex space-x-4 mb-6">
                <Badge variant="secondary" className="bg-blue-600 text-white">Trusted</Badge>
                <Badge variant="secondary" className="bg-green-600 text-white">Secure</Badge>
                <Badge variant="secondary" className="bg-purple-600 text-white">Reliable</Badge>
              </div>
              
              {/* Social Media */}
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            {/* Features */}
            <div>
              <h4 className="font-semibold mb-6 text-lg">Features</h4>
              <ul className="space-y-3 text-gray-300">
                <li><Link to="/background-verification" className="hover:text-white transition-colors hover:underline">Background Verification</Link></li>
                <li><Link to="/lease-extension" className="hover:text-white transition-colors hover:underline">Lease Extension</Link></li>
                <li><Link to="/utility-payments" className="hover:text-white transition-colors hover:underline">Utility Payments</Link></li>
                <li><Link to="/service-provider-management" className="hover:text-white transition-colors hover:underline">Service Management</Link></li>
              </ul>
            </div>
            
            {/* Support */}
            <div>
              <h4 className="font-semibold mb-6 text-lg">Support</h4>
              <ul className="space-y-3 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors hover:underline">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors hover:underline">Contact Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors hover:underline">User Guides</a></li>
                <li><a href="#" className="hover:text-white transition-colors hover:underline">API Documentation</a></li>
              </ul>
            </div>
            
            {/* Newsletter */}
            <div>
              <h4 className="font-semibold mb-6 text-lg">Stay Updated</h4>
              <p className="text-gray-300 mb-4 text-sm">
                Join 10,000+ others who get community tips & updates
              </p>
              <form onSubmit={handleNewsletterSignup} className="space-y-3">
                <div className="flex">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2 rounded-l-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 rounded-l-none">
                    <Mail className="w-4 h-4" />
                  </Button>
                </div>
              </form>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-300">
            <p>&copy; 2024 AptCircle. All rights reserved. Made with ❤️ for Indian communities.</p>
            <div className="flex justify-center space-x-6 mt-4 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;