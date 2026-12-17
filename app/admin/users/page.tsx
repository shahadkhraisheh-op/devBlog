import { requireUser, serverFetch } from "@/app/lib/server-api";

import type { User } from "@/app/lib/auth-types";

import UserControls from "@/app/components/admin/UserControl";

import styles from "./Users.module.css";

export default async function UsersPage() {
  const admin = await requireUser("admin");

  const response = await serverFetch("/admin/users");

  if (!response.ok) {
    throw new Error("Failed to load users");
  }

  const users: User[] = await response.json();

  const pendingUsers = users.filter((user) => user.status === "pending");

  const approvedUsers = users.filter((user) => user.status === "approved");

  const rejectedUsers = users.filter((user) => user.status === "rejected");

  return (
    <section className={styles.container}>
      <h1>User Management</h1>

      <div className={styles.statistics}>
        <div className={styles.card}>
          <span>Total Users</span>
          <h2>{users.length}</h2>
        </div>

        <div className={styles.card}>
          <span>Pending</span>
          <h2>{pendingUsers.length}</h2>
        </div>

        <div className={styles.card}>
          <span>Approved</span>
          <h2>{approvedUsers.length}</h2>
        </div>

        <div className={styles.card}>
          <span>Rejected</span>
          <h2>{rejectedUsers.length}</h2>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>

                <td>{user.name}</td>

                <td>{user.email}</td>

                <td>
                  <span className={`${styles.status} ${styles[user.status]}`}>
                    {user.status}
                  </span>
                </td>

                <td>{user.role ?? "Not assigned"}</td>

                <td>
                  <UserControls user={user} currentAdminId={admin.id} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && <p>No users found.</p>}
      </div>
    </section>
  );
}
