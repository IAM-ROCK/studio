"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "./ui/select";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "./ui/form";
import { useUser } from "../contexts/UserContext";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../lib/firebase/firebase";

const marketplaces = [
    { id: "ca", name: "Canada" },
    { id: "us", name: "United States" },
    { id: "mx", name: "Mexico" },
    { id: "br", name: "Brazil" },
    { id: "de", name: "Germany" },
    { id: "es", name: "Spain" },
    { id: "fr", name: "France" },
    { id: "gb", name: "United Kingdom" },
    { id: "in", name: "India" },
    { id: "it", name: "Italy" },
    { id: "jp", name: "Japan" },
    { id: "au", name: "Australia" },
    { id: "cn", name: "China" },
];

const formSchema = z.object({
    accountName: z.string().min(2, "Account name must be at least 2 characters."),
    marketplace: z.string(),
    sellerId: z.string().min(10, "Seller ID must be at least 10 characters."),
    mwsAuthToken: z.string().min(10, "MWS Auth Token must be at least 10 characters."),
});

type FormData = z.infer<typeof formSchema>;

export function ConnectAccountForm() {
    const { user, userProfile } = useUser(); // Correctly destructure userProfile
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [submissionStatus, setSubmissionStatus] = React.useState<
        "success" | "error" | null
    >(null);

    const form = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            accountName: "",
            marketplace: "us",
            sellerId: "",
            mwsAuthToken: "",
        },
    });

    async function onSubmit(values: FormData) {
        if (!user || !userProfile) { // Check for userProfile
            console.error("User not logged in or user profile not loaded");
            return;
        }

        setIsSubmitting(true);
        setSubmissionStatus(null);

        try {
            await addDoc(collection(db, "amazon_accounts"), {
                ...values,
                agencyId: userProfile.agencyId, // Access agencyId from userProfile
                status: "syncing",
            });
            setSubmissionStatus("success");
            form.reset();
        } catch (error) {
            console.error("Error connecting account:", error);
            setSubmissionStatus("error");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                    control={form.control}
                    name="accountName"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Account Name</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g. My Primary US Account" {...field} />
                            </FormControl>
                            <FormDescription>
                                A nickname for this Amazon account.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="marketplace"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Marketplace</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a marketplace" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {marketplaces.map((m) => (
                                        <SelectItem key={m.id} value={m.id}>
                                            {m.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="sellerId"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Seller ID</FormLabel>
                            <FormControl>
                                <Input placeholder="A1B2C3D4E5F6G7" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="mwsAuthToken"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>MWS Auth Token</FormLabel>
                            <FormControl>
                                <Input placeholder="amzn.mws.xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <Button type="submit" disabled={isSubmitting || !userProfile}>
                    {isSubmitting ? "Connecting..." : "Connect Account"}
                </Button>

                {submissionStatus === "success" && (
                    <p className="text-green-600">Account connected successfully!</p>
                )}
                {submissionStatus === "error" && (
                    <p className="text-red-600">Failed to connect account. Please try again.</p>
                )}
            </form>
        </Form>
    );
}