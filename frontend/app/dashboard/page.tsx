'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, Task } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import toast from 'react-hot-toast';
import TaskForm from '@/components/TaskForm';
import TaskList from '@/components/TaskList';
import TaskFilters from '@/components/TaskFilters';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    status: '',
    search: '',
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, authLoading, router]);

  useEffect(() => {
    if (isAuthenticated) {
      loadTasks();
    }
  }, [isAuthenticated, filters]);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const response = await api.getTasks({
        page: filters.page,
        limit: filters.limit,
        status: filters.status || undefined,
        search: filters.search || undefined,
      });
      setTasks(response.tasks);
      setPagination(response.pagination);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (data: {
    title: string;
    description?: string;
    status?: string;
  }) => {
    try {
      const newTask = await api.createTask(data);
      toast.success('Task created successfully!');
      setShowForm(false);
      loadTasks();
    } catch (error: any) {
      toast.error(error.message || 'Failed to create task');
      throw error;
    }
  };

  const handleUpdateTask = async (
    id: string,
    data: { title?: string; description?: string; status?: string }
  ) => {
    try {
      await api.updateTask(id, data);
      toast.success('Task updated successfully!');
      setEditingTask(null);
      loadTasks();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update task');
      throw error;
    }
  };

  const handleToggleTask = async (id: string) => {
    try {
      await api.toggleTask(id);
      toast.success('Task status updated!');
      loadTasks();
    } catch (error: any) {
      toast.error(error.message || 'Failed to toggle task');
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (!confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await api.deleteTask(id);
      toast.success('Task deleted successfully!');
      loadTasks();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete task');
    }
  };

  const handleLogout = async () => {
    try {
      await api.logout();
      router.push('/login');
      toast.success('Logged out successfully');
    } catch (error: any) {
      toast.error('Failed to logout');
    }
  };

  if (authLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Task Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                Welcome, {user?.email}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <button
              onClick={() => {
                setEditingTask(null);
                setShowForm(true);
              }}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium"
            >
              + New Task
            </button>
          </div>

          <TaskFilters
            filters={filters}
            onFilterChange={(newFilters) => {
              setFilters({ ...newFilters, page: 1 });
            }}
          />
        </div>

        {showForm && (
          <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
            <TaskForm
              task={editingTask}
              onSubmit={async (data) => {
                if (editingTask) {
                  await handleUpdateTask(editingTask.id, data);
                } else {
                  await handleCreateTask(data);
                }
              }}
              onCancel={() => {
                setShowForm(false);
                setEditingTask(null);
              }}
            />
          </div>
        )}

        <div className="bg-white rounded-lg shadow-xl p-6">
          {loading ? (
            <div className="text-center py-8">
              <div className="text-lg text-gray-600">Loading tasks...</div>
            </div>
          ) : (
            <>
              <TaskList
                tasks={tasks}
                onToggle={handleToggleTask}
                onEdit={(task) => {
                  setEditingTask(task);
                  setShowForm(true);
                }}
                onDelete={handleDeleteTask}
              />

              {pagination.totalPages > 1 && (
                <div className="mt-6 flex justify-center gap-2">
                  <button
                    onClick={() =>
                      setFilters({ ...filters, page: filters.page - 1 })
                    }
                    disabled={filters.page === 1}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    Previous
                  </button>
                  <span className="px-4 py-2 text-gray-700">
                    Page {pagination.page} of {pagination.totalPages}
                  </span>
                  <button
                    onClick={() =>
                      setFilters({ ...filters, page: filters.page + 1 })
                    }
                    disabled={filters.page >= pagination.totalPages}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

