'use client';
import { stIcons } from '@/src/assets/icons';
import { PrimaryButton } from '@/src/components/button/button';
import { PrimaryInput } from '@/src/components/inputs/input';
import SidebarOptions from '@/src/components/layouts/sidebarOptions';
import Modal from '@/src/components/modals/modal';
import Spinner from '@/src/components/spinner';
import Table from '@/src/components/table/Table';
import useMerchantCategory from '@/src/hooks/dashboardQueries/useMerchant';
import { sidebarOptionAtom } from '@/src/store/uiAtoms';
import { findDifferences } from '@/src/utils/function';
import { merchantCategorySchema } from '@/src/utils/schemas';
import { Field, FieldProps, Form, Formik } from 'formik';
import { useSetAtom } from 'jotai';
import { isEmpty } from 'lodash';
import { useEffect, useState } from 'react';
import { CgDanger } from 'react-icons/cg';

const MerchantCategory = () => {
  const { categories, page, setPage, deleteCategory } = useMerchantCategory();
  const setOpenSidebar = useSetAtom(sidebarOptionAtom);
  const [selected, setSelected] = useState<any | null>(null);
  const [isOpen, setIsopen] = useState(false);
  const handleClose = () => {
    setOpenSidebar(false);
    setSelected(null);
    setIsopen(false);
  };
  useEffect(() => {
    if (deleteCategory.isSuccess) {
      handleClose();
    }
  }, [deleteCategory.isSuccess, handleClose]);

  const columns = [
    {
      Header: 'Merchant Category',
      accessor: 'name',
      Cell: (row: any) => (
        <button className="underline-offset-8 font-bold">{row.name}</button>
      ),
    },
    {
      Header: 'Tax Percentage',
      accessor: 'tax_percentage',
      Cell: (row: any) => (
        <span className="text-light-green font-bold">{row.tax_percentage}</span>
      ),
    },
    {
      Header: 'Action',
      accessor: 'onboardingDate',
      Cell: (row: any) => (
        <div className="font-bold underline text-blue flex gap-2">
          <button
            onClick={() => {
              setSelected(row);
              setOpenSidebar(true);
            }}
            className="border rounded-lg hover:bg-white hover:opacity-80 px-2 py-1.5"
          >
            {stIcons['edit']()}
          </button>
          <button
            onClick={() => {
              setSelected(row);
              setIsopen(true);
            }}
            className="border rounded-lg hover:bg-white hover:opacity-80 px-2 py-1.5"
          >
            {stIcons['delete']()}
          </button>
        </div>
      ),
    },
  ];
  return (
    <article>
      <div className="flex justify-end">
        <PrimaryButton
          width="w-max"
          onClick={() => {
            setSelected(null);
            setOpenSidebar(true);
          }}
        >
          New Category
        </PrimaryButton>
      </div>
      <section>
        <section>
          <Table
            columns={columns}
            data={categories?.data?.categories || []}
            page={page}
            setPage={setPage}
            totalPages={10}
            loading={categories.isLoading}
          />
        </section>
      </section>
      <Modal
        isOpen={isOpen}
        onClose={() => setIsopen(false)}
        className="max-w-lg"
      >
        <CgDanger size={'2x'} className="w-12 h-12 mx-auto text-red-500" />
        <div className="min-h-[20vh] grid place-items-center">
          <p>
            Are you sure you want to delete{' '}
            <span className="text-[#008B4D] font-medium">{selected?.name}</span>
            ?
          </p>
          <div className="flex gap-4 max-sm:flex-col max-sm:mt-5">
            <PrimaryButton
              onClick={handleClose}
              disabled={deleteCategory?.isPending}
            >
              No, Cancel
            </PrimaryButton>
            <PrimaryButton
              onClick={() => deleteCategory.mutate(selected._id)}
              variant="red"
              disabled={deleteCategory?.isPending}
            >
              {deleteCategory?.isPending ? <Spinner /> : 'Yes, Delete'}
            </PrimaryButton>
          </div>
        </div>
      </Modal>
      <SidebarOptions title={selected ? 'Edit Category' : 'Add New Category'}>
        <InventoryCategoryCards data={selected} handleClose={handleClose} />
      </SidebarOptions>
    </article>
  );
};

export default MerchantCategory;

const InventoryCategoryCards = ({
  data,
  handleClose,
}: {
  data?: Record<string, any> | null;
  handleClose: () => void;
}) => {
  // console.log({ data });
  const { updateCategory, createCategory } = useMerchantCategory();
  const initialValues = {
    name: data?.name ?? '',
    tax_percentage: data?.tax_percentage ?? '',
  };
  const handleSubmit = async (values: any) => {
    if (data) {
      const updatePayload = findDifferences(values, initialValues);
      if (!isEmpty(updatePayload)) {
        updateCategory.mutateAsync({
          id: data?._id,
          ...values,
        });
      }
    } else {
      createCategory.mutateAsync({
        ...values,
        name: values.name.toLowerCase(),
      });
    }
  };
  if (createCategory.isSuccess || updateCategory.isSuccess) {
    handleClose();
  }
  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={merchantCategorySchema}
      enableReinitialize={true}
    >
      {() => {
        return (
          <Form>
            <div className="flex flex-col gap-2">
              <Field name="name">
                {({ field, meta }: FieldProps) => (
                  <PrimaryInput
                    placeholder="Enter Category name"
                    label="Category Name"
                    {...field}
                    error={meta.touched && meta.error ? meta.error : ''}
                  />
                )}
              </Field>
              <Field name="tax_percentage">
                {({ field, meta }: FieldProps) => (
                  <PrimaryInput
                    placeholder="Tax Percentage"
                    label="Tax Percentage"
                    type="number"
                    {...field}
                    error={meta.touched && meta.error ? meta.error : ''}
                  />
                )}
              </Field>

              <div className="flex justify-end items-center gap-4 mt-[20px]">
                <button
                  onClick={handleClose}
                  className="text-black text-[16px] font-[500] leading-[24px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={
                    createCategory.isPending || updateCategory.isPending
                  }
                  className="bg-[#F17B3A] w-fit px-[50px] py-[20px] rounded-[10px] text-white text-[16px] font-[500] leading-[24px]"
                >
                  {createCategory.isPending || updateCategory.isPending ? (
                    <Spinner />
                  ) : data ? (
                    'Update'
                  ) : (
                    'Save'
                  )}
                </button>
              </div>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
};
