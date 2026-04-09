import { useState } from "react";
import { motion } from "motion/react";
import { 
  Globe, 
  Plus, 
  MoreVertical, 
  ExternalLink, 
  RefreshCw,
  Search,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

const initialSites = [
  { id: "1", name: "Competitor Alpha", url: "https://alpha.com", status: "active", lastChecked: "12m ago", changes: 3 },
  { id: "2", name: "Competitor Beta", url: "https://beta.io", status: "active", lastChecked: "45m ago", changes: 0 },
  { id: "3", name: "Competitor Gamma", url: "https://gamma-tech.com", status: "error", lastChecked: "2h ago", changes: 0 },
  { id: "4", name: "Competitor Delta", url: "https://delta.app", status: "active", lastChecked: "1h ago", changes: 12 },
  { id: "5", name: "Competitor Epsilon", url: "https://epsilon.com", status: "active", lastChecked: "5m ago", changes: 1 },
];

export default function Sites() {
  const [sites, setSites] = useState(initialSites);
  const [search, setSearch] = useState("");

  const filteredSites = sites.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.url.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Monitored Sites</h1>
          <p className="text-[#6B7280] mt-1">Manage your competitive surveillance landscape.</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-none gap-2">
              <Plus className="w-4 h-4" /> Add Website
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-none border-[#E5E7EB]">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Add New Target</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-xs font-bold uppercase tracking-wider">Company Name</Label>
                <Input id="name" placeholder="Acme Corp" className="rounded-none border-[#E5E7EB]" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="url" className="text-xs font-bold uppercase tracking-wider">Website URL</Label>
                <Input id="url" placeholder="https://acme.com" className="rounded-none border-[#E5E7EB]" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" className="rounded-none">Cancel</Button>
              <Button className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-none">Start Monitoring</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>

      <div className="flex items-center gap-4 bg-white p-4 border border-[#E5E7EB]">
        <Search className="w-4 h-4 text-[#9CA3AF]" />
        <Input 
          placeholder="Search sites..." 
          className="border-none shadow-none focus-visible:ring-0 p-0 text-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSites.map((site, i) => (
          <motion.div
            key={site.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="border-[#E5E7EB] shadow-none rounded-none group hover:border-[#2563EB] transition-all">
              <CardHeader className="flex flex-row items-start justify-between pb-2">
                <div className="space-y-1">
                  <CardTitle className="text-lg font-bold group-hover:text-[#2563EB] transition-colors">{site.name}</CardTitle>
                  <p className="text-xs text-[#6B7280] font-mono flex items-center gap-1">
                    {site.url} <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </p>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-none">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-2">
                    {site.status === "active" ? (
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 rounded-none text-[10px] uppercase font-bold gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Active
                      </Badge>
                    ) : (
                      <Badge className="bg-red-100 text-red-700 hover:bg-red-100 rounded-none text-[10px] uppercase font-bold gap-1">
                        <AlertCircle className="w-3 h-3" /> Error
                      </Badge>
                    )}
                    <span className="text-[10px] text-[#9CA3AF] font-bold uppercase tracking-wider">Checked {site.lastChecked}</span>
                  </div>
                  {site.changes > 0 && (
                    <Badge className="bg-[#2563EB] text-white rounded-none text-[10px] uppercase font-bold">
                      {site.changes} Changes
                    </Badge>
                  )}
                </div>
                
                <div className="mt-6 pt-6 border-t border-[#F3F4F6] flex gap-2">
                  <Button variant="outline" className="flex-1 rounded-none text-xs font-bold uppercase tracking-wider h-9">
                    View History
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-none h-9 w-9">
                    <RefreshCw className="w-3 h-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
