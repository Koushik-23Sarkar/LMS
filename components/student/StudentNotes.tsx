"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { PlusCircle, Edit3, Trash2, Video } from "lucide-react";
import { MOCK_NOTES } from "@/testing/mockData";
export const StudentNotes = () => {
  const [editing, setEditing] = useState(null);
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            My Notes
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            {MOCK_NOTES.length} notes across 3 courses
          </p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-500 text-white h-9 text-sm gap-2">
          <PlusCircle className="h-3.5 w-3.5" /> Add Note
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {MOCK_NOTES.map((note) => (
          <Card
            key={note.id}
            className="bg-[#0f1420] border-white/8 hover:border-white/15 transition-all"
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="space-y-1">
                  <Badge
                    variant="outline"
                    className="text-xs border-blue-500/30 text-blue-400 bg-blue-500/10"
                  >
                    {note.course.split(" ").slice(0, 3).join(" ")}
                  </Badge>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-slate-500 hover:text-white hover:bg-white/5"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-slate-500 hover:text-rose-400 hover:bg-rose-500/5"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed mb-4">
                {note.content}
              </p>
              <Separator className="bg-white/5 mb-3" />
              <div className="flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                  <Video className="h-3 w-3" />
                  <span>{note.video}</span>
                  <span className="text-slate-600">·</span>
                  <span className="font-mono text-blue-400">{note.time}</span>
                </div>
                <span>{note.createdAt}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
