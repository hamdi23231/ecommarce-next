"use client";

import Link from "next/link";
import {
  FaChevronRight, FaCity, FaGear, FaLocationDot, FaPen, FaPhone, FaPlus, FaTrash, FaUser,
} from "react-icons/fa6";
import { FormEvent, ReactNode, useEffect, useState } from "react";

const API = "https://ecommerce.routemisr.com/api/v1";

type Address = { _id: string; name: string; details: string; phone: string; city: string };
type Tab = "settings" | "addresses";
type Message = { ok: boolean; text: string } | null;

async function api(path: string, method = "GET", body?: object) {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("Please sign in first");
  const res = await fetch(API + path, {
    method,
    headers: { "Content-Type": "application/json", token },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.errors?.msg ?? data.message ?? "Request failed");
  return data;
}

const errorText = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong");

function readToken(): { id?: string; name?: string; role?: string } {
  try {
    const base64 = localStorage.getItem("token")!.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return {};
  }
}

const card = "rounded-xl border border-gray-100 bg-white p-5 shadow-sm";
const input = "mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm font-normal outline-none focus:border-green-600";
const button = "rounded-lg px-4 py-2 text-sm font-semibold text-white disabled:opacity-50";

function Input({ label, value, onChange, type = "text", placeholder, required, minLength }: {
  label: string; value: string; onChange: (v: string) => void;
  type?: string; placeholder?: string; required?: boolean; minLength?: number;
}) {
  const [show, setShow] = useState(false);
  const password = type === "password";
  return (
    <label className="block text-sm font-semibold">
      {label}
      <span className="relative block">
        <input className={input} type={password && show ? "text" : type} value={value}
          placeholder={placeholder} required={required} minLength={minLength}
          onChange={(e) => onChange(e.target.value)} />
        {password && (
          <button type="button" aria-label="Show password" onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2">
            {show ? "🙈" : "👁"}
          </button>
        )}
      </span>
    </label>
  );
}

function Note({ message }: { message: Message }): ReactNode {
  if (!message) return null;
  return (
    <p role="status" className={`rounded-lg p-2 text-sm ${message.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>
      {message.text}
    </p>
  );
}

function Settings() {
  const [user, setUser] = useState<{ id?: string; role?: string }>({});
  const [profile, setProfile] = useState({ name: "", email: "", phone: "" });
  const [pass, setPass] = useState({ currentPassword: "", password: "", rePassword: "" });
  const [profileMsg, setProfileMsg] = useState<Message>(null);
  const [passMsg, setPassMsg] = useState<Message>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const t = readToken();
      setUser(t);
      setProfile((p) => ({ ...p, name: t.name ?? "" }));
    });
    return () => clearTimeout(timer);
  }, []);

  const saveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setProfileMsg(null);
    try {
      // send only the filled fields
      const body = Object.fromEntries(Object.entries(profile).filter(([, v]) => v.trim()));
      await api("/users/updateMe/", "PUT", body);
      setProfileMsg({ ok: true, text: "Profile updated" });
    } catch (err) {
      setProfileMsg({ ok: false, text: errorText(err) });
    } finally {
      setBusy(false);
    }
  };

  const changePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (pass.password !== pass.rePassword) return setPassMsg({ ok: false, text: "Passwords do not match" });
    setBusy(true);
    setPassMsg(null);
    try {
      const data = await api("/users/changeMyPassword", "PUT", pass);
      if (data.token) localStorage.setItem("token", data.token); // the old token stops working
      setPass({ currentPassword: "", password: "", rePassword: "" });
      setPassMsg({ ok: true, text: "Password changed" });
    } catch (err) {
      setPassMsg({ ok: false, text: errorText(err) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-bold">Account Settings</h2>
        <p className="text-sm text-gray-500">Update your profile information and change your password</p>
      </div>

      <form onSubmit={saveProfile} className={`${card} space-y-3`}>
        <h3 className="font-semibold">👤 Profile Information</h3>
        <Input label="Full Name" value={profile.name} onChange={(name) => setProfile({ ...profile, name })} required />
        <Input label="Email Address" type="email" placeholder="Enter your email" value={profile.email}
          onChange={(email) => setProfile({ ...profile, email })} />
        <Input label="Phone Number" type="tel" placeholder="01xxxxxxxxx" value={profile.phone}
          onChange={(phone) => setProfile({ ...profile, phone })} />
        <Note message={profileMsg} />
        <button disabled={busy} className={`${button} bg-green-600`}>💾 Save Changes</button>

        <div className="space-y-2 border-t pt-3 text-sm">
          <h4 className="font-semibold">Account Information</h4>
          <div className="flex justify-between gap-2"><span className="text-gray-500">User ID</span><span className="truncate">{user.id ?? "--"}</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Role</span><span className="rounded bg-green-50 px-2 capitalize text-green-700">{user.role ?? "user"}</span></div>
        </div>
      </form>

      <form onSubmit={changePassword} className={`${card} space-y-3`}>
        <h3 className="font-semibold">🔒 Change Password</h3>
        <Input label="Current Password" type="password" placeholder="Enter your current password" required
          value={pass.currentPassword} onChange={(currentPassword) => setPass({ ...pass, currentPassword })} />
        <Input label="New Password" type="password" placeholder="Enter your new password" required minLength={6}
          value={pass.password} onChange={(password) => setPass({ ...pass, password })} />
        <p className="text-xs text-gray-500">Must be at least 6 characters</p>
        <Input label="Confirm New Password" type="password" placeholder="Confirm your new password" required
          value={pass.rePassword} onChange={(rePassword) => setPass({ ...pass, rePassword })} />
        <Note message={passMsg} />
        <button disabled={busy} className={`${button} bg-amber-600`}>🔒 Change Password</button>
      </form>
    </div>
  );
}

const emptyAddress = { name: "", details: "", phone: "", city: "" };

function Addresses() {
  const [list, setList] = useState<Address[]>([]);
  const [form, setForm] = useState(emptyAddress);
  const [editId, setEditId] = useState("");
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState<Message>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api("/addresses")
      .then((res) => setList(res.data))
      .catch((e) => setMessage({ ok: false, text: errorText(e) }));
  }, []);

  const openForm = (a?: Address) => {
    setEditId(a?._id ?? "");
    setForm(a ? { name: a.name, details: a.details, phone: a.phone, city: a.city } : emptyAddress);
    setMessage(null);
    setOpen(true);
  };

  const save = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      let res = await api("/addresses", "POST", form);
      // editing: add the new version first, then remove the old one, so nothing is lost
      if (editId) res = await api(`/addresses/${editId}`, "DELETE");
      setList(res.data);
      setOpen(false);
    } catch (err) {
      setMessage({ ok: false, text: errorText(err) });
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: string) => {
    if (!window.confirm("Delete this address?")) return;
    setBusy(true);
    setMessage(null);
    try {
      setList((await api(`/addresses/${id}`, "DELETE")).data);
    } catch (err) {
      setMessage({ ok: false, text: errorText(err) });
    } finally {
      setBusy(false);
    }
  };

  const iconButton = "grid h-8 w-8 place-items-center rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">My Addresses</h2>
          <p className="text-sm text-gray-500">Manage your saved delivery addresses</p>
        </div>
        <button onClick={() => openForm()} className={`${button} flex items-center gap-2 bg-green-600 shadow-md hover:bg-green-700`}>
          <FaPlus /> Add Address
        </button>
      </div>

      <Note message={message} />

      {open && (
        <form onSubmit={save} className={`${card} space-y-3`}>
          <h3 className="font-semibold">{editId ? "Edit Address" : "Add New Address"}</h3>
          <Input label="Address Name" placeholder="Home" required value={form.name} onChange={(name) => setForm({ ...form, name })} />
          <Input label="City" required value={form.city} onChange={(city) => setForm({ ...form, city })} />
          <Input label="Details" required value={form.details} onChange={(details) => setForm({ ...form, details })} />
          <Input label="Phone" type="tel" placeholder="01xxxxxxxxx" required value={form.phone} onChange={(phone) => setForm({ ...form, phone })} />
          <div className="flex gap-2">
            <button disabled={busy} className={`${button} bg-green-600`}>Save Address</button>
            <button type="button" onClick={() => setOpen(false)} className="rounded-lg bg-gray-100 px-4 py-2 text-sm">Cancel</button>
          </div>
        </form>
      )}

      {list.length === 0 && <p className={card}>No saved addresses.</p>}

      <div className="grid gap-3 lg:grid-cols-2">
        {list.map((a) => (
          <div key={a._id} className={`${card} flex items-start gap-3`}>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-green-50 text-green-600">
              <FaLocationDot />
            </span>
            <div className="min-w-0 flex-1 text-sm">
              <b>{a.name}</b>
              <p className="text-gray-500">{a.details}</p>
              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
                <span className="flex items-center gap-1.5"><FaPhone /> {a.phone}</span>
                <span className="flex items-center gap-1.5"><FaCity /> {a.city}</span>
              </p>
            </div>
            <button disabled={busy} onClick={() => openForm(a)} aria-label={`Edit ${a.name}`} className={iconButton}><FaPen className="text-xs text-gray-600" /></button>
            <button disabled={busy} onClick={() => remove(a._id)} aria-label={`Delete ${a.name}`} className={iconButton}><FaTrash className="text-xs text-gray-600" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

const tabs: { id: Tab; label: string; Icon: typeof FaUser }[] = [
  { id: "addresses", label: "My Addresses", Icon: FaLocationDot },
  { id: "settings", label: "Settings", Icon: FaGear },
];

const features = [
  ["🚚", "Free Shipping", "On orders over 500 EGP"],
  ["↩️", "Easy Returns", "14-day return policy"],
  ["🛡", "Secure Payment", "100% secure checkout"],
  ["🎧", "24/7 Support", "Contact us anytime"],
];

export default function Profile() {
  const [tab, setTab] = useState<Tab>("addresses");

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="bg-gradient-to-r from-green-600 to-green-400 text-white">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-6">
          <nav className="text-xs text-green-100">
            <Link href="/">Home</Link> / <span className="text-white">My Account</span>
          </nav>
          <div className="mt-3 flex items-center gap-3">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/20 text-2xl"><FaUser /></span>
            <div>
              <h1 className="text-2xl font-bold">My Account</h1>
              <p className="text-sm text-green-100">Manage your addresses and account settings</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl items-start gap-5 px-4 py-5 md:grid-cols-[230px_1fr]">
        <aside className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <p className="border-b border-gray-100 p-4 text-sm font-bold">My Account</p>
          <div className="space-y-1 p-2">
            {tabs.map(({ id, label, Icon }) => {
              const active = tab === id;
              return (
                <button key={id} onClick={() => setTab(id)} aria-pressed={active}
                  className={`flex w-full items-center gap-3 rounded-xl p-2.5 text-sm ${active ? "bg-green-50 text-green-700" : "text-gray-600 hover:bg-gray-50"}`}>
                  <span className={`grid h-8 w-8 place-items-center rounded-lg ${active ? "bg-green-500 text-white" : "bg-gray-100 text-gray-500"}`}>
                    <Icon />
                  </span>
                  <span className="flex-1 text-left">{label}</span>
                  <FaChevronRight className={`text-xs ${active ? "text-green-600" : "text-gray-400"}`} />
                </button>
              );
            })}
          </div>
        </aside>
        <main>{tab === "settings" ? <Settings /> : <Addresses />}</main>
      </div>

      <div className="mt-4 bg-green-50">
        <div className="mx-auto grid max-w-6xl gap-4 p-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(([icon, title, text]) => (
            <div key={title} className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white" aria-hidden="true">{icon}</span>
              <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-gray-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}