"use client";
import React, { useEffect, useState, FormEvent, useRef } from "react";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import Aos from "aos";
import "aos/dist/aos.css";
// Define your task type
interface Task {
  id: string;
  title: string;
  description: string;
  created_at: string;
}

// Define task input structure (for new and update forms)
interface TaskInput {
  title: string;
  description: string;
}

// Supabase initialization
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
console.log(supabaseUrl);
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey);

const TaskPage: React.FC =() => {

    useEffect(() => {
        Aos.init({ duration: 500, easing: "linear" });
      }, []);
    
    
  const [newTask, setNewTask] = useState<TaskInput>({ title: "", description: "" });
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newUpdateTask, setNewUpdateTask] = useState<TaskInput>({ title: "", description: "" });
  const [editingId, setEditingId] = useState<string | null>(null);

  // Fetch tasks from Supabase
  const fetchTask = async () => {
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Error reading tasks:", error.message);
    } else if (data) {
      setTasks(data as Task[]);
    }
  };

  const chatEndRef = useRef<HTMLDivElement | null>(null);
  

 useEffect(() => {
  fetchTask();
}, []);

useEffect(() => {
  chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
}, [tasks]); // scroll when tasks change





  // Handle task submission
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const currentTime = new Date().toISOString();

    const { error } = await supabase.from("tasks").insert([
      {
        title: newTask.title,
        description: newTask.description,
        created_at: currentTime,
      },
    ]);

    if (error) {
      console.error("Error adding task:", error.message);
    } else {
      setNewTask({ title: "", description: "" });
      fetchTask();
    }
  };

  // Delete task
  const deleteTask = async (id: string) => {
    const { error } = await supabase.from("tasks").delete().eq("id", id);

    if (error) {
      console.error("Error deleting task:", error.message);
    } else {
      fetchTask();
    }
  };

  // Edit task
  const isEdit = async (id: string) => {
    const { error } = await supabase
      .from("tasks")
      .update({
        title: newUpdateTask.title,
        description: newUpdateTask.description,
      })
      .eq("id", id);

    if (error) {
      console.error("Error updating task:", error.message);
      return;
    }

    setEditingId(null);
    setNewUpdateTask({ title: "", description: "" });
    fetchTask();
  };

  return (
    <section>
      <div className="grid grid-cols-[150px_1fr] h-screen  overflow-y-auto" ref={chatEndRef} data-aos="zoom-out-right">
         <div className="border-2 border-[#36d5d0] bg-[#36d5d0] h-screen"></div>
        <div className="grid justify-center items-center capitalize text-black h-screen  " >
          <form onSubmit={handleSubmit}  className="  w-150  flex flex-col justify-center items-center shadow-2xl h-120">
            <h1 className="text-3xl font-semibold py-2">Task Manager</h1>

            <label>Task Title</label>
            
            <input
              required
              type="text"
              value={newTask.title}
              onChange={(e) => setNewTask((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="Title"
              className=" outline-0 focus:border-[#36d5d0] px-4 bg-white shadow-lg w-58   border-1 w-100 h-10 mt-2.5"
            /><br/>

            <label>Description</label>
          
            <textarea
              value={newTask.description}
              onChange={(e) => setNewTask((prev) => ({ ...prev, description: e.target.value }))}
              required
              cols={28}
              rows={2}
              maxLength={100}
              placeholder="Description"
              className="resize-none bg-white px-4 py-2.5 outline-0 shadow-lg border-1 w-100 mt-2.5 focus:border-[#36d5d0]"
            />
            <br />

            <button
              type="submit"
              className="w-100 text-sm font-medium px-5 py-3 rounded-sm cursor-pointer border-[#36d5d0] bg-[#36d5d0]"
            >
              Add Task
            </button>
          </form>
          <div className="grid gap-2.5 justify-center items-center mt-6 text-center text-sm border-2"  >
          {tasks.map((tk) => {
            const formattedTime = new Date(tk.created_at).toLocaleString();

            return (
              <div key={tk.id}  className="">
                {editingId === tk.id ? (
                  <div className="border-1 py-2 mt-2 p-2 shadow-xl rounded-sm">
                    <input
                      type="text"
                      value={newUpdateTask.title}
                      onChange={(e) =>
                        setNewUpdateTask((prev) => ({ ...prev, title: e.target.value }))
                      }
                      placeholder="Edit title"
                      className="w-full mb-2 px-1.5 text-black border-1 h-10"
                    />
                    <textarea
                      value={newUpdateTask.description}
                      onChange={(e) =>
                        setNewUpdateTask((prev) => ({ ...prev, description: e.target.value }))
                      }
                      placeholder="Edit description"
                      className="w-full mb-2 text-black border-1 px-1.5 py-1.5 resize-none "
                    />

                    <button
                      onClick={() => isEdit(tk.id)}
                      className="bg-[#36d5d0] px-3 py-1 rounded-sm text-white cursor-pointer"
                    >
                      Save
                    </button>

                    <button
                      onClick={() => deleteTask(tk.id)}
                      className="bg-red-600 px-3 py-1 rounded-sm text-white ml-2 cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                ) : (
                  <div ref={chatEndRef} className="border-1 w-100 mt-1.5 py-1.5 px-1.5">
                    <h1 className="py-1.5 border-1">{tk.title}</h1>
                    <p className="border-1 mt-1.5">{tk.description}</p>
                    <p className="border-1 mt-1.5">{formattedTime}</p>
                    <button
                      className="cursor-pointer border-1 h-8 w-20 mt-1.5 rounded-sm bg-[#36d5d0] "
                      onClick={() => {
                        setEditingId(tk.id);
                        setNewUpdateTask({ title: tk.title, description: tk.description });
                      }}
                    >
                      Edit
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div >
        </div>

        
      </div>
    </section>
  );
};

export default TaskPage;
