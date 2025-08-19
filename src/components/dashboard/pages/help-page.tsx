"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Search, 
  Mail, 
  MessageCircle, 
  Phone, 
  Book, 
  HelpCircle, 
  ExternalLink,
  Clock,
  Send
} from "lucide-react";
import { faqItems, supportChannels } from "@/lib/mockData";

export function HelpPage() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Mail":
        return <Mail className="w-5 h-5" />;
      case "MessageCircle":
        return <MessageCircle className="w-5 h-5" />;
      case "Phone":
        return <Phone className="w-5 h-5" />;
      case "Book":
        return <Book className="w-5 h-5" />;
      default:
        return <HelpCircle className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="creative-card p-8">
        <div className="flex justify-between items-center gap-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Help & Support</h1>
            <p className="text-slate-600">Get help and find answers to common questions</p>
          </div>
          <Badge className="bg-blue-600/20 text-blue-400 border-blue-600/30">
            <HelpCircle className="w-4 h-4 mr-1" />
            Support Available
          </Badge>
        </div>
      </div>

      {/* Search */}
      <Card className="creative-card backdrop-blur-sm">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search help articles..."
              className="pl-10 border border-slate-300 text-slate-600 placeholder-slate-400"
            />
          </div>
        </CardContent>
      </Card>

      {/* Support Channels */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {supportChannels.map((channel) => (
          <Card key={channel.id} className="creative-card transition-colors cursor-pointer text-primary-foreground">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  {getIcon(channel.icon)}
                </div>
                <div>
                  <CardTitle className="text-slate-600 text-sm">{channel.name}</CardTitle>
                  <p className="text-xs text-slate-400">{channel.description}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-slate">{channel.contact}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Clock className="w-3 h-3 text-slate" />
                  <span className="text-xs text-slate">{channel.available}</span>
                </div>
              </div>
              <Button size="sm" className="w-full bg-blue-600 text-slate-100 hover:bg-blue-700">
                <ExternalLink className="w-3 h-3 mr-1" />
                Contact
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* FAQ */}
      <Card className="creative-card">
        <CardHeader>
          <CardTitle className="text-slate-600">Frequently Asked Questions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {faqItems.map((faq) => (
              <div key={faq.id} className="border-b border-slate-800 pb-4 last:border-b-0 last:pb-0">
                <h3 className="text-slate-600 font-medium mb-2">{faq.question}</h3>
                <p className="text-slate-400 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Contact Form */}
      <Card className="creative-card">
        <CardHeader>
          <CardTitle className="text-white">Contact Support</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-600 mb-1">
                  Name
                </label>
                <Input
                  id="name"
                  type="text"
                  className="border border-slate-300 text-slate-600 placeholder-slate-400"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-600 mb-1">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  className="border border-slate-300 text-slate-600 placeholder-slate-400"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-slate-600 mb-1">
                Subject
              </label>
              <Input
                id="subject"
                type="text"
                className="border border-slate-300 text-slate-600 placeholder-slate-400"
                placeholder="How can we help you?"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-600 mb-1">
                Message
              </label>
              <Textarea
                id="message"
                rows={4}
                className="border border-slate-300 text-slate-600 placeholder-slate-400"
                placeholder="Describe your issue or question..."
              />
            </div>
            <Button type="submit" className="bg-blue-600 text-slate-100 hover:bg-blue-700">
              <Send className="w-4 h-4 mr-2" />
              Send Message
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
} 