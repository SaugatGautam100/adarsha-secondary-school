'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Menu, 
  X, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar, 
  Users, 
  BookOpen, 
  Award,
  Target,
  Eye,
  GraduationCap,
  Building,
  Microscope,
  Computer,
  Palette,
  Music,
  Trophy,
  Star,
  Clock,
  ChevronRight,
  Facebook,
  Twitter,
  Instagram,
  Youtube
} from 'lucide-react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    'Home', 'About', 'Academics', 'Admissions', 'Facilities', 'News', 'Contact'
  ];

  const facilities = [
    { icon: Building, title: 'Modern Classrooms', description: 'Well-equipped classrooms with modern teaching aids' },
    { icon: Microscope, title: 'Science Laboratory', description: 'Fully equipped labs for Physics, Chemistry, and Biology' },
    { icon: Computer, title: 'Computer Lab', description: 'State-of-the-art computer lab with latest technology' },
    { icon: BookOpen, title: 'Library', description: 'Extensive collection of books and digital resources' },
    { icon: Palette, title: 'Art Studio', description: 'Creative space for artistic expression and learning' },
    { icon: Music, title: 'Music Room', description: 'Professional music room with instruments and equipment' }
  ];

  const achievements = [
    { title: 'Academic Excellence Award 2024', date: 'March 15, 2024', type: 'Academic' },
    { title: 'Inter-School Science Competition Winner', date: 'February 20, 2024', type: 'Competition' },
    { title: 'Best Sports Team Regional Championship', date: 'January 30, 2024', type: 'Sports' }
  ];

  const events = [
    { title: 'Science Fair 2024', date: 'April 25, 2024', time: '10:00 AM' },
    { title: 'Parent-Teacher Conference', date: 'May 5, 2024', time: '2:00 PM' },
    { title: 'Annual Sports Day', date: 'May 15, 2024', time: '9:00 AM' }
  ];

  const faculty = [
    { name: 'Dr. Sarah Johnson', position: 'Principal', subject: 'Educational Leadership', experience: '15 years' },
    { name: 'Prof. Michael Chen', position: 'Vice Principal', subject: 'Mathematics', experience: '12 years' },
    { name: 'Ms. Emily Davis', position: 'Head of Science', subject: 'Physics', experience: '10 years' }
  ];

  const alumni = [
    { name: 'John Smith', graduation: '2019', achievement: 'Software Engineer at Google', image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Sarah Wilson', graduation: '2018', achievement: 'Medical Doctor', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'David Brown', graduation: '2020', achievement: 'Research Scientist', image: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=400' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <GraduationCap className="h-8 w-8 text-red-800" />
              </div>
              <div className="hidden md:block">
                <div className="ml-4">
                  <h1 className="text-xl font-bold text-gray-900">Adarsha Secondary School</h1>
                </div>
              </div>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {navItems.map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-700 hover:text-red-800 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
            
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="bg-gray-100 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-200 transition-colors duration-200"
              >
                {isMenuOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-700 hover:text-red-800 block px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-br from-red-50 to-red-100 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/adarsha.png"
            alt="School building"
          
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Adarsha Secondary School
            </h1>
            <p className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto">
              Nurturing Excellence, Building Character, Shaping Future Leaders
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-red-800 hover:bg-red-900 text-white px-8 py-3 text-lg">
                Apply Now
              </Button>
              <Button variant="outline" className="border-red-800 text-red-800 hover:bg-red-800 hover:text-white px-8 py-3 text-lg">
                Take a Tour
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Our School</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              With over 50 years of educational excellence, Adoratin Secondary School has been a cornerstone of quality education in our community.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-red-800" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">1,200+</h3>
              <p className="text-gray-600">Students</p>
            </div>
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="h-8 w-8 text-red-800" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">80+</h3>
              <p className="text-gray-600">Faculty Members</p>
            </div>
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="h-8 w-8 text-red-800" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">95%</h3>
              <p className="text-gray-600">Success Rate</p>
            </div>
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-red-800" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">50+</h3>
              <p className="text-gray-600">Years of Excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="border-l-4 border-l-red-800 shadow-lg">
              <CardHeader>
                <div className="flex items-center mb-4">
                  <Eye className="h-8 w-8 text-red-800 mr-3" />
                  <CardTitle className="text-2xl font-bold text-gray-900">Our Vision</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  To be a leading educational institution that empowers students to become confident, creative, and compassionate global citizens who contribute positively to society and lead meaningful lives.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-red-800 shadow-lg">
              <CardHeader>
                <div className="flex items-center mb-4">
                  <Target className="h-8 w-8 text-red-800 mr-3" />
                  <CardTitle className="text-2xl font-bold text-gray-900">Our Mission</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  To provide exceptional education that nurtures intellectual curiosity, fosters character development, and prepares students for success in an ever-changing world through innovative teaching methods and holistic development programs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section id="facilities" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Facilities</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              State-of-the-art facilities designed to enhance learning and provide the best educational experience.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center mb-4">
                    <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                      <facility.icon className="h-6 w-6 text-red-800" />
                    </div>
                    <CardTitle className="text-xl font-semibold text-gray-900">{facility.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{facility.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Academics */}
      <section id="academics" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Academic Programs</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive curriculum designed to prepare students for higher education and future careers.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-t-4 border-t-red-800">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-gray-900">Science & Technology</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Advanced STEM curriculum with hands-on laboratory experiences and cutting-edge technology integration.</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Physics</Badge>
                  <Badge variant="secondary">Chemistry</Badge>
                  <Badge variant="secondary">Biology</Badge>
                  <Badge variant="secondary">Computer Science</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-t-4 border-t-red-800">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-gray-900">Humanities</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Rich humanities program fostering critical thinking, communication skills, and cultural understanding.</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Literature</Badge>
                  <Badge variant="secondary">History</Badge>
                  <Badge variant="secondary">Geography</Badge>
                  <Badge variant="secondary">Social Studies</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-t-4 border-t-red-800">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-gray-900">Arts & Culture</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Creative arts program encouraging self-expression and artistic development across multiple disciplines.</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Visual Arts</Badge>
                  <Badge variant="secondary">Music</Badge>
                  <Badge variant="secondary">Drama</Badge>
                  <Badge variant="secondary">Dance</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Faculty & Staff */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Faculty & Staff</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Dedicated educators committed to nurturing every student's potential and academic success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {faculty.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-24 h-24 bg-gradient-to-br from-red-100 to-red-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <GraduationCap className="h-12 w-12 text-red-800" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-gray-900">{member.name}</CardTitle>
                  <CardDescription className="text-red-800 font-medium">{member.position}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-2">Subject: {member.subject}</p>
                  <p className="text-gray-600">Experience: {member.experience}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* News & Events */}
      <section id="news" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">News & Events</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay updated with the latest happenings and upcoming events at our school.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Trophy className="h-6 w-6 text-red-800 mr-2" />
                Recent Achievements
              </h3>
              <div className="space-y-6">
                {achievements.map((achievement, index) => (
                  <Card key={index} className="border-l-4 border-l-red-800">
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                        <Badge className="bg-red-100 text-red-800">{achievement.type}</Badge>
                      </div>
                      <p className="text-gray-600 text-sm flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {achievement.date}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Calendar className="h-6 w-6 text-red-800 mr-2" />
                Upcoming Events
              </h3>
              <div className="space-y-6">
                {events.map((event, index) => (
                  <Card key={index} className="border-l-4 border-l-blue-500">
                    <CardContent className="pt-6">
                      <h4 className="font-semibold text-gray-900 mb-2">{event.title}</h4>
                      <div className="flex items-center text-gray-600 text-sm space-x-4">
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {event.date}
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {event.time}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admissions */}
      <section id="admissions" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Admissions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join our community of learners and begin your journey toward academic excellence.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Admission Process</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-red-100 w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-red-800 font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Submit Application</h4>
                    <p className="text-gray-600">Complete and submit the online application form with required documents.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-red-100 w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-red-800 font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Entrance Examination</h4>
                    <p className="text-gray-600">Take the entrance examination to assess academic readiness.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-red-100 w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-red-800 font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Interview</h4>
                    <p className="text-gray-600">Participate in an interview with our admissions committee.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-red-100 w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-red-800 font-bold text-sm">4</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Enrollment</h4>
                    <p className="text-gray-600">Complete enrollment process and join our school community.</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <Button className="bg-red-800 hover:bg-red-900 text-white">
                  Download Application Form
                </Button>
              </div>
            </div>
            
            <Card className="border-2 border-red-200">
              <CardHeader className="bg-red-50">
                <CardTitle className="text-2xl font-bold text-red-800">Key Dates</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                    <span className="text-gray-700">Application Deadline</span>
                    <span className="font-semibold text-gray-900">March 31, 2024</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                    <span className="text-gray-700">Entrance Exam</span>
                    <span className="font-semibold text-gray-900">April 15, 2024</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                    <span className="text-gray-700">Interview Period</span>
                    <span className="font-semibold text-gray-900">April 20-25, 2024</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Results Announced</span>
                    <span className="font-semibold text-gray-900">May 1, 2024</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Alumni */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Alumni</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Proud graduates making a difference in their communities and the world.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {alumni.map((alumnus, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <img
                    src={alumnus.image}
                    alt={alumnus.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <CardTitle className="text-xl font-semibold text-gray-900">{alumnus.name}</CardTitle>
                  <CardDescription className="text-red-800 font-medium">Class of {alumnus.graduation}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{alumnus.achievement}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* School Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">School Gallery</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Take a visual tour of our beautiful campus and vibrant school life.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg?auto=compress&cs=tinysrgb&w=500',
              'https://images.pexels.com/photos/289740/pexels-photo-289740.jpeg?auto=compress&cs=tinysrgb&w=500',
              'https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=500',
              'https://images.pexels.com/photos/301926/pexels-photo-301926.jpeg?auto=compress&cs=tinysrgb&w=500',
              'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=500',
              'https://images.pexels.com/photos/2041627/pexels-photo-2041627.jpeg?auto=compress&cs=tinysrgb&w=500'
            ].map((image, index) => (
              <div key={index} className="relative group overflow-hidden rounded-lg shadow-lg">
                <img
                  src={image}
                  alt={`School gallery ${index + 1}`}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button variant="outline" className="text-white border-white hover:bg-white hover:text-black">
                    View Image
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're here to answer your questions and help you learn more about our school.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-gray-900">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start">
                    <MapPin className="h-6 w-6 text-red-800 mr-4 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Address</h4>
                      <p className="text-gray-600">123 Education Street<br />Academic District, City 12345</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Phone className="h-6 w-6 text-red-800 mr-4 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                      <p className="text-gray-600">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Mail className="h-6 w-6 text-red-800 mr-4 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                      <p className="text-gray-600">info@adoratinsecondary.edu</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4">Follow Us</h4>
                    <div className="flex space-x-4">
                      <div className="bg-red-100 w-10 h-10 rounded-full flex items-center justify-center hover:bg-red-200 transition-colors cursor-pointer">
                        <Facebook className="h-5 w-5 text-red-800" />
                      </div>
                      <div className="bg-red-100 w-10 h-10 rounded-full flex items-center justify-center hover:bg-red-200 transition-colors cursor-pointer">
                        <Twitter className="h-5 w-5 text-red-800" />
                      </div>
                      <div className="bg-red-100 w-10 h-10 rounded-full flex items-center justify-center hover:bg-red-200 transition-colors cursor-pointer">
                        <Instagram className="h-5 w-5 text-red-800" />
                      </div>
                      <div className="bg-red-100 w-10 h-10 rounded-full flex items-center justify-center hover:bg-red-200 transition-colors cursor-pointer">
                        <Youtube className="h-5 w-5 text-red-800" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900">Send us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                      <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-800 focus:border-transparent" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                      <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-800 focus:border-transparent" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input type="email" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-800 focus:border-transparent" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                    <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-800 focus:border-transparent" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-800 focus:border-transparent"></textarea>
                  </div>
                  
                  <Button className="w-full bg-red-800 hover:bg-red-900 text-white">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <GraduationCap className="h-8 w-8 text-red-400 mr-2" />
                <h3 className="text-xl font-bold">Adoratin Secondary School</h3>
              </div>
              <p className="text-gray-300 mb-4">
                Nurturing Excellence, Building Character, Shaping Future Leaders for over 50 years.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#about" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#academics" className="text-gray-300 hover:text-white transition-colors">Academics</a></li>
                <li><a href="#admissions" className="text-gray-300 hover:text-white transition-colors">Admissions</a></li>
                <li><a href="#facilities" className="text-gray-300 hover:text-white transition-colors">Facilities</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Programs</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Science & Technology</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Humanities</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Arts & Culture</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Sports</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-300">
                <p className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  123 Education Street
                </p>
                <p className="flex items-center">
                  <Phone className="h-4 w-4 mr-2" />
                  +1 (555) 123-4567
                </p>
                <p className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  info@adoratinsecondary.edu
                </p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-300">
              © 2024 Adoratin Secondary School. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}