"use client";
import React, { useState, ChangeEvent, FormEvent, useContext } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import {
//   FaPaperPlane,
//   FaMapMarkerAlt,
//   FaPhone,
//   FaEnvelope,
//   FaFacebook,
//   FaTwitter,
//   FaLinkedin,
//   FaInstagram,
// } from "react-icons/fa";
import {
  Send as FaPaperPlane,
  LocationOn as FaMapMarkerAlt,
  Phone as FaPhone,
  Email as FaEnvelope,
  Facebook as FaFacebook,
  Twitter as FaTwitter,
  LinkedIn as FaLinkedin,
  Instagram as FaInstagram,
} from "@mui/icons-material";
import ApiContext from "@/contexts/APIContext/ApiContext";
import { APIEndpoints } from "@/Helpers/Constants";

interface FormData {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  serviceType: string;
  message: string;
}

interface Errors {
  fullName?: string;
  email?: string;
  message?: string;
  serviceType?: string;
  phone?: string;
}

const ContactUs: React.FC = () => {
  const { CallAPIEndpoint } = useContext(ApiContext);
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    serviceType: "",
    message: "",
  });

  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const validateForm = (): Errors => {
    const newErrors: Errors = {};
    if (!formData.fullName) newErrors.fullName = "Full name is required";
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.message) newErrors.message = "Message is required";
    if (!formData.serviceType)
      newErrors.serviceType = "Please select a service type";
    if (!/^\d{5,}$/.test(formData.phone)) {
      newErrors.phone = "Phone number format incorrect";
    }
    return newErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);
      try {
        await CallAPIEndpoint({
          name: APIEndpoints.contactUs,
          method: "POST",
          data: {
            fullName: formData.fullName,
            companyName: formData.companyName,
            email: formData.email,
            mobileNumber: formData.phone,
            message: formData.message,
            serviceType: formData.serviceType,
          },
        });
        toast.success("Query registered. Be assured. We will get back to you.");
        setFormData({
          fullName: "",
          companyName: "",
          email: "",
          phone: "",
          serviceType: "",
          message: "",
        });
      } catch (error) {
        toast.error(
          error?.message
            ? error?.message
            : "Something went wrong. Please try again.",
        );
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setErrors(newErrors);
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name as keyof Errors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  return (
    <div className="bg-background mt-18 min-h-screen px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h1 className="text-heading font-heading mb-4">
            Contact Our Shipping Experts
          </h1>
          <p className="text-accent mx-auto max-w-2xl text-body">
            Get in touch with our team for professional shipping solutions
            tailored to your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <div className="bg-card rounded-sm p-6 shadow-sm md:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="fullName"
                  className="font-heading text-foreground block text-body"
                >
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`border-border mt-1 block w-full rounded-sm border px-3 py-2 text-body ${errors.fullName ? "border-destructive" : "border-border"}`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-sm text-destructive">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="companyName"
                  className="font-heading text-foreground block text-body"
                >
                  Company Name
                </label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  className="border-border mt-1 block w-full rounded-sm border px-3 py-2 text-body"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="font-heading text-foreground block text-body"
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`border-border mt-1 block w-full rounded-sm border px-3 py-2 text-body ${errors.email ? "border-destructive" : "border-border"}`}
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="font-heading text-foreground block text-body"
                >
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`border-border mt-1 block w-full rounded-sm border px-3 py-2 text-body ${errors?.phone ? "border-destructive" : "border-border"}`}
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-destructive">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="serviceType"
                  className="font-heading text-foreground block text-body"
                >
                  Service Type *
                </label>
                <select
                  id="serviceType"
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleChange}
                  className={`border-input mt-1 block w-full rounded-sm px-3 py-2 text-body ${errors.serviceType ? "border-destructive" : "border-border"}`}
                >
                  <option value="">Select a service</option>
                  <option value="freight">Freight Shipping</option>
                  <option value="international">International Transport</option>
                  <option value="logistics">Logistics Consultation</option>
                  <option value="custom">Custom Shipping Solutions</option>
                </select>
                {errors.serviceType && (
                  <p className="mt-1 text-sm text-destructive">
                    {errors.serviceType}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="font-heading text-foreground block text-body"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className={`border-border mt-1 block w-full rounded-sm border px-3 py-2 text-body ${errors.message ? "border-destructive" : "border-border"}`}
                ></textarea>
                {errors.message && (
                  <p className="mt-1 text-sm text-destructive">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                style={{ color: "white" }}
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-black bg-primary px-4 py-2 transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {isSubmitting ? (
                  "Submitting..."
                ) : (
                  <>
                    <FaPaperPlane className="h-4 w-4" />
                    Submit Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-card rounded-sm p-6 shadow-sm md:p-8">
              <h2 className="font-heading text-foreground mb-6 text-xl">
                Contact Information
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <FaMapMarkerAlt className="mt-1 h-6 w-6" />
                  <div>
                    <h3 className="font-heading text-foreground">
                      Our Location
                    </h3>
                    <p className="text-accent text-body">
                      11th Floor, Bhumiraj Costarica, Sanpada
                    </p>
                    <p className="text-accent text-body">Navi Mumbai, 400705</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FaPhone className="mt-1 h-6 w-6" />
                  <div>
                    <h3 className="font-heading text-foreground">
                      Phone Numbers
                    </h3>
                    <p className="text-accent text-body">
                      Main Office: +91 88288-91999
                    </p>
                    <p className="text-accent text-body">
                      Customer Support: +91 86559-65906
                    </p>
                    <p className="text-accent text-body">
                      24/7 Emergency: +91 86559-65906
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FaEnvelope className="mt-1 h-6 w-6" />
                  <div>
                    <h3 className="font-heading text-foreground">
                      Email Addresses
                    </h3>
                    <p className="text-accent text-body">
                      General Inquiries: support@toffreight.com
                    </p>
                    <p className="text-accent text-body">
                      Support: support@toffreight.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-sm p-6 shadow-sm md:p-8">
              <h2 className="font-heading text-foreground mb-6 text-xl">
                Connect With Us
              </h2>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="text-accent transition-colors hover:text-primary"
                  style={{ color: "black" }}
                >
                  <FaFacebook className="h-6 w-6" />
                </a>
                <a
                  href="#"
                  className="text-accent transition-colors hover:text-primary"
                  style={{ color: "black" }}
                >
                  <FaTwitter className="h-6 w-6" />
                </a>
                <a
                  href="#"
                  className="text-accent transition-colors hover:text-primary"
                  style={{ color: "black" }}
                >
                  <FaLinkedin className="h-6 w-6" />
                </a>
                <a
                  href="#"
                  className="text-accent transition-colors hover:text-primary"
                  style={{ color: "black" }}
                >
                  <FaInstagram className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
