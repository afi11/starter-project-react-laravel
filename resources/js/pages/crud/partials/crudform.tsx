import FileInput from '@/components/form/input/FileInput';
import Input from '@/components/form/input/InputField';
import TextArea from '@/components/form/input/TextArea';
import { useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

interface CrudFormProps {
    item: any | null;
    onSuccess: () => void;
    onCancel: () => void;
}

export default function ({ item, onSuccess, onCancel }: CrudFormProps) {
    const isEdit = !!item;

    const { data, setData, post, processing, errors, reset } = useForm({
        title: item?.title || '',
        description: item?.description || '',
        file_path: null as File | null,
        _method: isEdit ? 'put' : 'post',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        const routeStr = isEdit ? `/crud/${item.id}` : '/crud';

        post(routeStr, {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                onSuccess();
            },
        });
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-4">
            <div>
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Judul
                </label>
                <Input
                    id="title"
                    className='"w-full focus:border-brand-500 rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-white'
                    value={data.title}
                    onChange={(e) => setData('title', e.target.value)}
                    error={!!errors.title}
                    hint={errors.title}
                />
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Deskripsi
                </label>
                <TextArea
                    value={data.description}
                    onChange={(value) => setData('description', value)}
                    error={!!errors.description}
                    hint={errors.description}
                />
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    File (Opsional)
                </label>
                <FileInput
                    onChange={(e) =>
                        setData(
                            'file_path',
                            e.target.files ? e.target.files[0] : null,
                        )
                    }
                    className="file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100 w-full text-sm text-gray-500 file:mr-4 file:rounded-md file:border-0 file:px-4 file:py-2 file:text-sm file:font-semibold dark:text-gray-400 dark:file:bg-gray-800 dark:file:text-gray-300"
                />

                {errors.file_path && (
                    <span className="text-xs text-red-500">
                        {errors.file_path}
                    </span>
                )}
            </div>

            <div className="mt-4 flex justify-end gap-3">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                    Batal
                </button>
                <button
                    type="submit"
                    disabled={processing}
                    className="bg-brand-500 hover:bg-brand-600 rounded-lg px-4 py-2 text-sm font-medium text-white transition disabled:opacity-50"
                >
                    {processing ? 'Menyimpan...' : 'Simpan Data'}
                </button>
            </div>
        </form>
    );
}
