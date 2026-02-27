"use client";

import React, { useState, useEffect } from 'react';
import { Plus, ListFilter, Trash2, CheckCircle2, Circle, AlertCircle, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

export type TaskStatus = 'active' | 'completed';

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  createdAt: number;
  completedAt?: number;
}

function CurrentTimeDisplay() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!time) return <div className="h-9 w-24 bg-muted/20 animate-pulse rounded-full" />;

  return (
    <div className="bg-card/80 backdrop-blur-sm border border-border/50 px-4 py-1.5 rounded-full shadow-sm text-xs font-semibold tabular-nums text-primary flex items-center gap-2">
      <Clock className="h-3 w-3" />
      {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
    </div>
  );
}

export default function MomentumTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [filter, setFilter] = useState<'all' | TaskStatus>('all');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const savedTasks = localStorage.getItem('momentum-tasks');
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.error('Failed to load tasks from local storage', e);
      }
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('momentum-tasks', JSON.stringify(tasks));
    }
  }, [tasks, isMounted]);

  const addTask = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: newTaskTitle.trim(),
      status: 'active',
      createdAt: Date.now(),
    };

    setTasks([newTask, ...tasks]);
    setNewTaskTitle('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => {
      if (t.id === id) {
        const newStatus = t.status === 'active' ? 'completed' : 'active';
        return { 
          ...t, 
          status: newStatus,
          completedAt: newStatus === 'completed' ? Date.now() : undefined
        };
      }
      return t;
    }));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'all') return true;
    return t.status === filter;
  });

  const activeCount = tasks.filter(t => t.status === 'active').length;

  if (!isMounted) return null;

  return (
    <div className="space-y-6 relative">
      <div className="absolute -top-16 right-0 animate-fade-in [animation-delay:50ms]">
        <CurrentTimeDisplay />
      </div>

      <Card className="border-none shadow-sm overflow-hidden bg-card animate-fade-in [animation-delay:100ms]">
        <CardContent className="p-1">
          <form onSubmit={addTask} className="flex items-center gap-2 p-3">
            <div className="flex-1 relative">
              <Input
                placeholder="What needs to be done?"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                className="border-none focus-visible:ring-0 text-lg py-6 shadow-none"
              />
            </div>
            <Button 
              type="submit" 
              size="icon" 
              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 w-12 transition-transform hover:scale-105 active:scale-95"
              disabled={!newTaskTitle.trim()}
            >
              <Plus className="h-6 w-6" />
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in [animation-delay:200ms]">
        <Tabs defaultValue="all" onValueChange={(v) => setFilter(v as any)} className="w-full sm:w-auto">
          <TabsList className="bg-muted/30 p-1">
            <TabsTrigger value="all" className="data-[state=active]:bg-card data-[state=active]:shadow-sm px-6">All</TabsTrigger>
            <TabsTrigger value="active" className="data-[state=active]:bg-card data-[state=active]:shadow-sm px-6">Active</TabsTrigger>
            <TabsTrigger value="completed" className="data-[state=active]:bg-card data-[state=active]:shadow-sm px-6">Completed</TabsTrigger>
          </TabsList>
        </Tabs>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground bg-card/50 px-3 py-1.5 rounded-full self-start sm:self-auto">
          <AlertCircle className="h-4 w-4 text-accent" />
          <span>{activeCount} tasks remaining</span>
        </div>
      </div>

      <div className="space-y-3 min-h-[400px]">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task, index) => (
            <TaskItem 
              key={task.id} 
              task={task} 
              onToggle={toggleTask} 
              onDelete={deleteTask}
              index={index}
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in [animation-delay:300ms]">
            <div className="h-16 w-16 bg-muted/20 rounded-full flex items-center justify-center mb-4">
              <ListFilter className="h-8 w-8 text-muted-foreground/30" />
            </div>
            <h3 className="text-lg font-medium text-muted-foreground">
              No {filter !== 'all' ? filter : ''} tasks found
            </h3>
            <p className="text-sm text-muted-foreground/60 max-w-[200px] mt-1">
              Start your journey by adding a new task above.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function TaskItem({ task, onToggle, onDelete, index }: { 
  task: Task; 
  onToggle: (id: string) => void; 
  onDelete: (id: string) => void;
  index: number;
}) {
  const isCompleted = task.status === 'completed';
  
  const formatTime = (ts: number) => {
    return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (ts: number) => {
    return new Date(ts).toLocaleDateString();
  };

  return (
    <Card 
      className={`group border-none shadow-sm transition-all duration-300 hover:shadow-md animate-slide-in`}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <CardContent className="p-4 flex items-center gap-4">
        <div className="flex items-center justify-center shrink-0">
          <button
            onClick={() => onToggle(task.id)}
            className={`transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-full`}
            aria-label={isCompleted ? "Mark incomplete" : "Mark complete"}
          >
            {isCompleted ? (
              <CheckCircle2 className="h-6 w-6 text-accent fill-accent/10" />
            ) : (
              <Circle className="h-6 w-6 text-muted-foreground/40 hover:text-primary transition-colors" />
            )}
          </button>
        </div>
        
        <div className="flex-1 min-w-0">
          <p className={`text-base font-medium transition-all duration-300 truncate ${isCompleted ? 'text-muted-foreground line-through opacity-60' : 'text-foreground'}`}>
            {task.title}
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-[10px] uppercase tracking-wider font-semibold text-muted-foreground/50">
            <span className="flex items-center gap-1">
              Created {formatDate(task.createdAt)} at {formatTime(task.createdAt)}
            </span>
            {task.completedAt && (
              <Badge variant="secondary" className="text-[9px] px-1.5 py-0 h-4 bg-accent/10 text-accent border-none font-bold">
                Done at {formatTime(task.completedAt)}
              </Badge>
            )}
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(task.id)}
          className="text-muted-foreground/30 hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-all rounded-full h-8 w-8"
          aria-label="Delete task"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}