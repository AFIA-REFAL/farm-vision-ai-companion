import { useState, useEffect } from "react";
import { Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface CommunityMessage {
  id: string;
  name: string;
  message: string;
  created_at: string;
}

const Community = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<CommunityMessage[]>([]);
  const [isPosting, setIsPosting] = useState(false);

  // Fetch messages on mount
  useEffect(() => {
    fetchMessages();

    // Subscribe to realtime updates
    const channel = supabase
      .channel('community_messages')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'community_messages'
        },
        (payload) => {
          setMessages(prev => [payload.new as CommunityMessage, ...prev]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from('community_messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching messages:', error);
      return;
    }

    setMessages(data || []);
  };

  const handlePost = async () => {
    if (!name.trim() || !message.trim()) {
      toast({ 
        title: "Missing Information", 
        description: "Please fill in both name and message",
        variant: "destructive" 
      });
      return;
    }
    
    setIsPosting(true);

    const { error } = await supabase
      .from('community_messages')
      .insert([{ name: name.trim(), message: message.trim() }]);

    if (error) {
      toast({ 
        title: "Error", 
        description: "Failed to post message",
        variant: "destructive" 
      });
      setIsPosting(false);
      return;
    }

    toast({ title: "Message Posted!", description: "Your community message has been shared." });
    setName("");
    setMessage("");
    setIsPosting(false);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8 text-center">
          <h1 className="font-heading text-4xl font-bold mb-4">Community Space 🌾</h1>
          <p className="text-muted-foreground">Share your farming experiences and connect with others</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Post Message Card */}
          <Card className="p-6 animate-fade-in h-fit">
            <h2 className="font-heading text-2xl font-semibold mb-4">Share Your Message</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-base font-semibold mb-2 block">
                  Name
                </Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="text-base"
                />
              </div>

              <div>
                <Label htmlFor="message" className="text-base font-semibold mb-2 block">
                  Your Message
                </Label>
                <Textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your thoughts with the community..."
                  className="min-h-[120px] text-base"
                />
              </div>

              <Button 
                onClick={handlePost} 
                disabled={!name.trim() || !message.trim() || isPosting}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold text-base py-6"
              >
                <Send className="mr-2 h-5 w-5" />
                {isPosting ? "Posting..." : "Post Message"}
              </Button>
            </div>
          </Card>

          {/* Community Messages Card */}
          <Card className="p-6 animate-fade-in">
            <h2 className="font-heading text-2xl font-semibold mb-4 flex items-center gap-2">
              <MessageCircle className="h-6 w-6" />
              Community Messages
            </h2>
            <div className="space-y-4 max-h-[500px] overflow-y-auto">
              {messages.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <MessageCircle className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>No messages yet. Be the first to share!</p>
                </div>
              ) : (
                messages.map((msg) => (
                  <Card key={msg.id} className="p-4 bg-secondary/30">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-semibold text-primary">{msg.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(msg.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm">{msg.message}</p>
                  </Card>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Community;
