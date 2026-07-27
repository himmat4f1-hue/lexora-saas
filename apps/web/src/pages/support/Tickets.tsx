import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ticketsAPI } from '../../services/api';

const ticketSchema = z.object({
  subject: z.string().min(5),
  category: z.string().min(1),
  priority: z.string().min(1),
  description: z.string().min(20)
});

type TicketFormData = z.infer<typeof ticketSchema>;

export default function Tickets() {
  const [showForm, setShowForm] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<any>(null);

  const { data: ticketsData, refetch } = useQuery({
    queryKey: ['tickets'],
    queryFn: () => ticketsAPI.getAll()
  });

  const { register, handleSubmit, formState: { errors }, reset } = useForm<TicketFormData>({
    resolver: zodResolver(ticketSchema)
  });

  const createMutation = useMutation({
    mutationFn: (data: TicketFormData) => ticketsAPI.create(data),
    onSuccess: () => {
      reset();
      setShowForm(false);
      refetch();
    }
  });

  const onSubmit = (data: TicketFormData) => {
    createMutation.mutate(data);
  };

  const tickets = ticketsData?.data || [];

  return (
    <div className="py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Support Tickets</h1>
          <p className="text-gray-600 mt-2">Get help with your issues</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-semibold"
        >
          {showForm ? 'Cancel' : 'Create New Ticket'}
        </button>
      </div>

      {/* Create Ticket Form */}
      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Create Support Ticket</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Subject</label>
              <input
                {...register('subject')}
                type="text"
                placeholder="Brief description of your issue"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
              {errors.subject && <p className="text-red-500 text-sm">{errors.subject.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Category</label>
                <select {...register('category')} className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option value="">Select Category</option>
                  <option value="billing">Billing</option>
                  <option value="technical">Technical</option>
                  <option value="feature">Feature Request</option>
                  <option value="other">Other</option>
                </select>
                {errors.category && <p className="text-red-500 text-sm">{errors.category.message}</p>}
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Priority</label>
                <select {...register('priority')} className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option value="">Select Priority</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
                {errors.priority && <p className="text-red-500 text-sm">{errors.priority.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Description</label>
              <textarea
                {...register('description')}
                placeholder="Detailed description of your issue"
                rows={6}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
              {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
            </div>

            <button
              type="submit"
              disabled={createMutation.isPending}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 font-semibold"
            >
              {createMutation.isPending ? 'Creating...' : 'Create Ticket'}
            </button>
          </form>
        </div>
      )}

      {/* Tickets List */}
      <div className="space-y-4">
        {tickets.length > 0 ? (
          tickets.map((ticket: any) => (
            <div
              key={ticket.id}
              onClick={() => setSelectedTicket(ticket)}
              className="bg-white rounded-lg shadow p-6 cursor-pointer hover:shadow-lg transition"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{ticket.subject}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      ticket.status === 'open'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {ticket.status}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">Ticket #{ticket.id?.slice(0, 8)}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  ticket.priority === 'high'
                    ? 'bg-red-100 text-red-800'
                    : ticket.priority === 'medium'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {ticket.priority}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-600 mb-4">No tickets yet</p>
            <button
              onClick={() => setShowForm(true)}
              className="text-blue-600 hover:underline font-semibold"
            >
              Create your first ticket
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
